<#
.SYNOPSIS
  Menyiapkan project 001 di repo dinamis (workspace banyak project) yang memakai repo statis sebagai git submodule.

.DESCRIPTION
  Hanya MENYALIN dokumen hidup (CLAUDE.md, konvensi git, README project, paket handoff). Bahan statis
  (data, aset, kode situs, dokumen legacy) TIDAK disalin: repo dinamis merujuknya lewat submodule
  `upstream/static` (D-022). Skrip tidak menjalankan git di repo tujuan; perintah submodule dicetak di akhir.
  Bila ada file tujuan yang sudah ada, skrip berhenti sebelum menyalin apa pun (kecuali -Force).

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
$notes = Join-Path $repoRoot 'notes'

if (-not (Test-Path $Target)) { throw "Folder tujuan belum ada: $Target (buat/clone repo baru dulu)" }
$Target = (Resolve-Path $Target).Path
if ($Target.TrimEnd('\').StartsWith($repoRoot.TrimEnd('\'), [StringComparison]::OrdinalIgnoreCase)) {
  throw "Tujuan berada di dalam repo statis. Pilih folder repo baru di luar: $repoRoot"
}

$proj = 'projects\001-inti-niaga-baja'
$copies = @(
  @{ Src = (Join-Path $handoffDir 'CLAUDE.template.md');                         Dest = 'CLAUDE.md' }
  @{ Src = (Join-Path $notes '2-organize\resources\git-conventions.md');          Dest = 'docs\GIT-CONVENTIONS.md' }
  @{ Src = (Join-Path $handoffDir 'PROJECT-README.template.md');                 Dest = "$proj\README.md" }
  @{ Src = (Join-Path $handoffDir 'README.md');                                   Dest = "$proj\docs\handoff\README.md" }
  @{ Src = (Join-Path $handoffDir 'MASTER-PROMPT.md');                            Dest = "$proj\docs\handoff\MASTER-PROMPT.md" }
  @{ Src = (Join-Path $handoffDir 'DATA-MODEL.md');                               Dest = "$proj\docs\handoff\DATA-MODEL.md" }
)
foreach ($c in $copies) { if (-not (Test-Path $c.Src -PathType Leaf)) { throw "Sumber tidak ada: $($c.Src)" } }

$conflicts = @($copies | Where-Object { Test-Path (Join-Path $Target $_.Dest) })
if ($conflicts.Count -gt 0 -and -not $Force) {
  Write-Host "Berhenti: $($conflicts.Count) file tujuan sudah ada (pakai -Force untuk menimpa):" -ForegroundColor Yellow
  $conflicts | ForEach-Object { Write-Host "  $($_.Dest)" }
  exit 1
}

if ($DryRun) {
  Write-Host "DRY RUN: $($copies.Count) file akan disalin ke $Target"
  $copies | ForEach-Object { Write-Host "  $($_.Dest)" }
  exit 0
}

foreach ($c in $copies) {
  $dest = Join-Path $Target $c.Dest
  $dir = Split-Path $dest -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
  Copy-Item -LiteralPath $c.Src -Destination $dest -Force
}

Write-Host "Selesai: $($copies.Count) file disalin ke $Target." -ForegroundColor Green
if (-not (Test-Path (Join-Path $Target 'upstream\static'))) {
  Write-Host "Berikutnya (di repo dinamis, setelah dicek): pasang repo statis sebagai submodule:"
  Write-Host "  git submodule add https://github.com/bahrimard/Company-Profile-Static-Website.git upstream/static"
} else {
  Write-Host "Submodule upstream/static sudah ada. Perbarui ke versi statis terbaru: git submodule update --remote upstream/static"
}
Write-Host "Lalu buka AI di repo dinamis -> 'Baca CLAUDE.md dan projects/001-inti-niaga-baja/docs/handoff/MASTER-PROMPT.md, lalu jalankan langkah pertama.'"
Write-Host "Belum ada git commit di repo tujuan (sengaja)."
