# Membuat paket rilis (zip) siap upload ke shared hosting.
#   -Mode launch : build produksi (gate DUMMY aktif; GAGAL bila masih ada data contoh / SITE_URL placeholder)
#   -Mode demo   : build pra-rilis (noindex, banner demo) untuk gladi bersih atau demo ke klien
# Paket TIDAK memuat folder _deploy/ (berisi berkas khusus situs lama; disalin terpisah). File tersembunyi (.htaccess) PASTI ikut.
# Syarat: Docker Desktop berjalan. Hasil: releases/inb-<mode>-<waktu>.zip (+ .sha256 + htaccess-situs-lama).
# Contoh: powershell -File scripts/package-release.ps1 -Mode demo
#         powershell -File scripts/package-release.ps1 -Mode launch -SiteUrl https://contoh.co.id
param(
  [ValidateSet("launch", "demo")][string]$Mode = "launch",
  [string]$SiteUrl = ""
)
$ErrorActionPreference = "Continue" # docker menulis status ke stderr; kegagalan diperiksa eksplisit
Set-Location (Split-Path $PSScriptRoot -Parent)
$root = (Get-Location).Path
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if ($SiteUrl) { $env:SITE_URL = $SiteUrl }
$script = if ($Mode -eq "launch") { "build:launch" } else { "build" }
Write-Host "== Build ($script)$(if ($SiteUrl) { ' SITE_URL=' + $SiteUrl })"
$log = docker compose run --rm --no-deps app npm run $script 2>&1 | Out-String
if ($LASTEXITCODE -ne 0) {
  Write-Host $log
  Write-Host "BUILD GAGAL/DITOLAK. Paket tidak dibuat." -ForegroundColor Red
  exit 1
}
if (-not (Test-Path "$root/dist/index.html") -or -not (Test-Path "$root/dist/.htaccess")) { Write-Host "dist/ tidak lengkap (index.html atau .htaccess hilang)" -ForegroundColor Red; exit 1 }

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$stage = "$root/.tmp-release/stage"
if (Test-Path $stage) { [IO.Directory]::Delete($stage, $true) }
[IO.Directory]::CreateDirectory($stage) | Out-Null
[IO.Directory]::CreateDirectory("$root/releases") | Out-Null

# Salin dist -> stage tanpa _deploy (Copy-Item -Force menyertakan file tersembunyi)
Get-ChildItem "$root/dist" -Force | Where-Object { $_.Name -ne "_deploy" } | ForEach-Object { Copy-Item $_.FullName -Destination $stage -Recurse -Force }

$zip = "$root/releases/inb-$Mode-$stamp.zip"
# Zip dibuat entri-per-entri dengan pemisah "/" (CreateFromDirectory di .NET Framework memakai "\" sehingga
# pengekstrak Linux di hosting bisa membuat file bernama "artikel\index.html" alih-alih folder).
$fs = [IO.File]::Open($zip, [IO.FileMode]::Create)
$arc = New-Object IO.Compression.ZipArchive($fs, [IO.Compression.ZipArchiveMode]::Create)
foreach ($f in Get-ChildItem $stage -Recurse -File -Force) {
  $rel = $f.FullName.Substring($stage.Length + 1).Replace("\", "/")
  $null = [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($arc, $f.FullName, $rel, [IO.Compression.CompressionLevel]::Optimal)
}
$arc.Dispose()
$fs.Dispose()

# Verifikasi isi zip
$z = [IO.Compression.ZipFile]::OpenRead($zip)
$names = $z.Entries | ForEach-Object { $_.FullName }
$z.Dispose()
$problems = @()
if ($names -notcontains ".htaccess") { $problems += ".htaccess tidak ada di zip" }
if ($names -notcontains "index.html") { $problems += "index.html tidak ada di zip" }
if ($names | Where-Object { $_ -like "_deploy*" }) { $problems += "_deploy ikut ter-zip" }
if ($names | Where-Object { $_ -match "\\" }) { $problems += "nama entri memakai backslash (tidak kompatibel Linux)" }
if ($problems.Count) { $problems | ForEach-Object { Write-Host "  GAGAL: $_" -ForegroundColor Red }; [IO.File]::Delete($zip); exit 1 }

$hash = (Get-FileHash $zip -Algorithm SHA256).Hash.ToLower()
"$hash  $(Split-Path $zip -Leaf)" | Set-Content "$zip.sha256" -Encoding ASCII
$old = "$root/dist/_deploy/htaccess-situs-lama.txt"
if (Test-Path $old) { Copy-Item $old "$root/releases/inb-$Mode-$stamp-htaccess-situs-lama.txt" }
[IO.Directory]::Delete($stage, $true)

$size = [math]::Round((Get-Item $zip).Length / 1MB, 2)
Write-Host ""
Write-Host "Paket siap: $zip" -ForegroundColor Green
Write-Host "  Isi     : $($names.Count) entri, $size MB; .htaccess dan index.html ada; _deploy tidak ikut"
Write-Host "  SHA-256 : $hash"
if (Test-Path $old) { Write-Host "  Redirect situs lama: releases/inb-$Mode-$stamp-htaccess-situs-lama.txt (simpan sebagai .htaccess di situs LAMA)" }
if ($Mode -eq "demo") { Write-Host "  CATATAN : paket DEMO (noindex, banner demo, data contoh). JANGAN dipublikasikan sebagai situs produksi." -ForegroundColor Yellow }
