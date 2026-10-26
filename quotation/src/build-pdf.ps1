# Membuat semua quotation (A1, A2, B1, B2, C1, C2, S1, S2, E1, E2): data.mjs -> MD + HTML (Node di Docker) -> PDF (Edge headless).
# Syarat: Docker berjalan. Pakai dari sesi PowerShell (bukan "powershell -File", agar -Only terbaca sebagai array): & quotation/src/build-pdf.ps1 [-Only A1,B2]
param([string[]]$Only)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent

Write-Output '== Generate MD + HTML'
docker run --rm -v "${root}:/q" -w /q node:24-bookworm-slim node src/build.mjs
if ($LASTEXITCODE -ne 0) { throw 'Generator gagal.' }

$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge tidak ditemukan.' }

Write-Output '== PDF'
foreach ($html in Get-ChildItem (Join-Path $root 'build') -Filter '*.html' | Sort-Object Name) {
  $key = $html.BaseName.Split('-')[-1]
  if ($Only -and $Only -notcontains $key) { continue }
  $pdf = Join-Path $root ($html.BaseName + '.pdf')
  if (Test-Path $pdf) { Remove-Item -LiteralPath $pdf }
  # Edge menulis log tak berbahaya ke stderr; jangan dianggap error
  $ErrorActionPreference = 'Continue'
  & $edge --headless --disable-gpu --no-pdf-header-footer "--print-to-pdf=$pdf" ([System.Uri]$html.FullName).AbsoluteUri 2>&1 | Out-Null
  $ErrorActionPreference = 'Stop'
  for ($i = 0; $i -lt 20 -and -not (Test-Path $pdf); $i++) { Start-Sleep -Milliseconds 500 }
  if (-not (Test-Path $pdf)) { throw "PDF gagal: $pdf" }
  Write-Output ("  {0,-34} {1,7:N0} KB" -f (Split-Path $pdf -Leaf), ((Get-Item $pdf).Length / 1KB))
}
