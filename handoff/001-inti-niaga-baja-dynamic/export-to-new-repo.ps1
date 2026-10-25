<#
.SYNOPSIS
  Menyalin paket handoff + data + aset + dokumen acuan project 001 ke folder repo baru (versi dinamis).

.DESCRIPTION
  Hanya MENYALIN. Tidak menghapus apa pun, tidak menjalankan git di repo tujuan, tidak menyalin
  .env / img-source / node_modules. Bila ada file tujuan yang sudah ada, skrip berhenti sebelum
  menyalin apa pun (kecuali -Force). Lihat handoff/001-inti-niaga-baja-dynamic/README.md.

.EXAMPLE
  powershell -File handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1 -Target "C:\path\ke\Company-Profile-Dynamic-Website"
  powershell -File handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1 -Target "C:\tmp\uji" -DryRun
#>
param(
  [Parameter(Mandatory = $true)][string]$Target,
  [switch]$Force,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

$handoffDir = $PSScriptRoot
$repoRoot = (Resolve-Path (Join-Path $handoffDir '..\..')).Path
$project = Join-Path $repoRoot 'projects\001-inti-niaga-baja'
$notes = Join-Path $repoRoot 'notes'

if (-not (Test-Path $project)) { throw "Folder project tidak ditemukan: $project" }
if (-not (Test-Path $Target)) { throw "Folder tujuan belum ada: $Target (buat/clone repo baru dulu)" }
$Target = (Resolve-Path $Target).Path
if ($Target.TrimEnd('\').StartsWith($repoRoot.TrimEnd('\'), [StringComparison]::OrdinalIgnoreCase)) {
  throw "Tujuan berada di dalam repo statis. Pilih folder repo baru di luar: $repoRoot"
}

# Daftar salinan: sumber (absolut) -> tujuan (relatif terhadap Target)
$copies = New-Object System.Collections.Generic.List[object]
function Add-Copy([string]$src, [string]$dest) {
  if (-not (Test-Path $src -PathType Leaf)) { throw "Sumber tidak ada: $src" }
  $copies.Add([pscustomobject]@{ Src = $src; Dest = $dest })
}
function Add-Dir([string]$srcDir, [string]$destDir, [string]$filter = '*') {
  if (-not (Test-Path $srcDir)) { throw "Folder sumber tidak ada: $srcDir" }
  $base = (Resolve-Path $srcDir).Path.TrimEnd('\')
  Get-ChildItem -Path $base -Recurse -File -Filter $filter | ForEach-Object {
    $rel = $_.FullName.Substring($base.Length + 1)
    Add-Copy $_.FullName (Join-Path $destDir $rel)
  }
}

# 1. Paket handoff
Add-Copy (Join-Path $handoffDir 'CLAUDE.template.md') 'CLAUDE.md'
foreach ($f in 'README.md', 'MASTER-PROMPT.md', 'DATA-MODEL.md') {
  Add-Copy (Join-Path $handoffDir $f) (Join-Path 'docs\handoff' $f)
}
# Konvensi branch/commit dipakai juga di repo baru (dokumen hidup, bukan legacy)
Add-Copy (Join-Path $notes '2-organize\resources\git-conventions.md') 'docs\GIT-CONVENTIONS.md'

# 2. Dokumen acuan (read-only di repo baru)
$p = Join-Path $notes '2-organize\projects'
$legacyDocs = [ordered]@{
  (Join-Path $notes '1-capture\prompts\001-inti-niaga-baja-company-profile.md') = 'prompt-asli.md'
  (Join-Path $notes 'DECISIONS.md')                                            = 'decisions-statis.md'
  (Join-Path $p '001-inti-niaga-baja-roadmap-evolusi.md')                       = 'roadmap-evolusi.md'
  (Join-Path $p '001-inti-niaga-baja.md')                                       = 'brief.md'
  (Join-Path $p '001-inti-niaga-baja-master-prompt.md')                         = 'master-prompt-statis.md'
  (Join-Path $p '001-inti-niaga-baja-audit-situs-lama.md')                      = 'audit-situs-lama.md'
  (Join-Path $p '001-inti-niaga-baja-checklist-go-live.md')                     = 'checklist-go-live.md'
  (Join-Path $p '001-inti-niaga-baja-checklist-migrasi.md')                     = 'checklist-migrasi.md'
  (Join-Path $p '001-inti-niaga-baja-panduan-deploy.md')                        = 'panduan-deploy-statis.md'
  (Join-Path $p '001-inti-niaga-baja-daftar-data-dummy.md')                     = 'daftar-data-dummy.md'
  (Join-Path $p '001-inti-niaga-baja-quotation.md')                             = 'quotation-001.md'
  (Join-Path $project 'CONTENT-GUIDE.md')                                       = 'content-guide-statis.md'
  (Join-Path $notes '2-organize\resources\hosting-pricing-portfolio.md')        = 'hosting-pricing-portfolio.md'
}
foreach ($k in $legacyDocs.Keys) { Add-Copy $k (Join-Path 'docs\legacy' $legacyDocs[$k]) }

# 3. Bahan seeder & aset
$seed = 'seed\legacy-static'
Add-Dir (Join-Path $project 'src\_data') (Join-Path $seed 'data') '*.json'
Add-Dir (Join-Path $project 'src\artikel\posts') (Join-Path $seed 'articles') '*.md'
Add-Copy (Join-Path $project 'src\assets\css\main.css') (Join-Path $seed 'assets\css\main.css')
Add-Copy (Join-Path $project 'src\assets\icons.svg') (Join-Path $seed 'assets\icons.svg')
Add-Dir (Join-Path $project 'src\assets\img') (Join-Path $seed 'assets\img')
$fonts = Join-Path $project 'dist\assets\fonts'
$fontsCopied = Test-Path $fonts
if ($fontsCopied) { Add-Dir $fonts (Join-Path $seed 'assets\fonts') }

# 4. Logika murni teruji (referensi untuk di-port)
# tests mengimpor "../src/lib/..." -> pertahankan susunan itu agar bisa langsung dijalankan
Add-Dir (Join-Path $project 'src\lib') (Join-Path $seed 'reference\src\lib') '*.js'
foreach ($t in 'lib.test.mjs', 'logic.test.mjs', 'jsonld.test.mjs') {
  Add-Copy (Join-Path $project "tests\$t") (Join-Path $seed "reference\tests\$t")
}

# Cek bentrok sebelum menyalin apa pun
$conflicts = @($copies | Where-Object { Test-Path (Join-Path $Target $_.Dest) })
$sourceMd = Join-Path $Target 'docs\legacy\SOURCE.md'
if (Test-Path $sourceMd) { $conflicts += [pscustomobject]@{ Dest = 'docs\legacy\SOURCE.md' } }
if ($conflicts.Count -gt 0 -and -not $Force) {
  Write-Host "Berhenti: $($conflicts.Count) file tujuan sudah ada (pakai -Force untuk menimpa):" -ForegroundColor Yellow
  $conflicts | Select-Object -First 15 | ForEach-Object { Write-Host "  $($_.Dest)" }
  exit 1
}

# Info sumber (git hanya dibaca)
$commit = 'tidak diketahui'; $dirty = ''
try {
  $commit = (& git -C $repoRoot rev-parse HEAD 2>$null)
  $st = (& git -C $repoRoot status --porcelain -- projects/001-inti-niaga-baja notes handoff 2>$null)
  if ($st) { $dirty = ' (ADA perubahan belum di-commit pada saat ekspor)' }
} catch { }

if ($DryRun) {
  Write-Host "DRY RUN: $($copies.Count) file akan disalin ke $Target (commit $commit$dirty)"
  $copies | Group-Object { ($_.Dest -split '\\')[0..1] -join '\' } | ForEach-Object { Write-Host ("  {0,-28} {1} file" -f $_.Name, $_.Count) }
  exit 0
}

foreach ($c in $copies) {
  $dest = Join-Path $Target $c.Dest
  $dir = Split-Path $dest -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
  Copy-Item -LiteralPath $c.Src -Destination $dest -Force
}

$today = Get-Date -Format 'yyyy-MM-dd'
$fontLine = if ($fontsCopied) { '- `assets/fonts/` diambil dari build terakhir (`dist/assets/fonts`).' } else { '- Font TIDAK ikut (repo statis belum di-build). Font: Inter Variable + Barlow Condensed 600/700 dari paket `@fontsource` (OFL).' }
$lines = @(
  '# SOURCE - Asal bahan legacy',
  '',
  "- **Repo asal:** https://github.com/bahrimard/Company-Profile-Static-Website (branch ``main``)",
  "- **Commit:** ``$commit``$dirty",
  "- **Tanggal ekspor:** $today",
  "- **Jumlah file:** $($copies.Count)",
  '',
  '## Aturan',
  '',
  '- `docs/legacy/` dan `seed/legacy-static/` adalah **salinan read-only**. Jangan diedit; perubahan data masuk lewat seeder/admin.',
  '- Tautan relatif di dokumen legacy menunjuk ke struktur repo statis dan bisa putus di sini; buka repo asal pada commit di atas bila perlu.',
  '- Gambar `assets/img/` adalah hasil olah. Status hak pakai tiap gambar ada di `data/images.json` (`ok|review|no`). Foto sumber (`img-source/`) sengaja tidak ikut.',
  '- Logika murni teruji ada di `reference/src/lib/`, tesnya di `reference/tests/`. Jalankan (Node 24, mis. di Docker) dari folder `reference/`: `node --test "tests/*.test.mjs"` (26 tes).',
  $fontLine,
  ''
)
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($sourceMd, ($lines -join "`n"), $utf8)

Write-Host "Selesai: $($copies.Count) file disalin ke $Target (commit $commit$dirty)." -ForegroundColor Green
Write-Host "Berikutnya: buka AI di folder itu -> 'Baca CLAUDE.md dan docs/handoff/MASTER-PROMPT.md, lalu jalankan langkah pertama.'"
Write-Host "Belum ada git commit di repo tujuan (sengaja)."
