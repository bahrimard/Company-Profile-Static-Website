# Build demo (pra-rilis, noindex) -> konversi ke format Cloudflare Pages -> (opsional) deploy via Wrangler di Docker.
# Kredensial: CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID dari .env di root repo (di-ignore git). Tidak pernah ditampilkan.
# Pakai:
#   powershell -File scripts/deploy-cloudflare.ps1                 # build + konversi saja (cek hasil di .tmp-cf/site)
#   powershell -File scripts/deploy-cloudflare.ps1 -Check          # + uji token (wrangler whoami), tanpa deploy
#   powershell -File scripts/deploy-cloudflare.ps1 -Deploy         # + deploy ke Cloudflare Pages (PUBLIK — konfirmasi Bahri dulu)
param(
  [string]$ProjectName = 'inti-niaga-baja-demo',
  [string]$SiteUrl = '',
  [switch]$Check,
  [switch]$Deploy,
  [string]$EnvFile = ''
)
$ErrorActionPreference = 'Stop'
$wrangler = 'wrangler@4.149.0'
Set-Location (Split-Path $PSScriptRoot -Parent)
$root = (Get-Location).Path
if (-not $SiteUrl) { $SiteUrl = "https://$ProjectName.pages.dev" }
if (-not $EnvFile) { $EnvFile = Join-Path (Split-Path (Split-Path $root -Parent) -Parent) '.env' }

Write-Output "== Build demo (SITE_URL=$SiteUrl)"
if (Test-Path .tmp-cf) { Remove-Item -Recurse -Force .tmp-cf }
docker compose run --rm --no-deps -e SITE_URL=$SiteUrl -e SITE_LAUNCHED=false app sh -c "node scripts/validate-data.mjs && node_modules/.bin/eleventy --output=.tmp-cf/site --quiet && node scripts/cloudflare-pages.mjs .tmp-cf/site"
if ($LASTEXITCODE -ne 0) { throw 'Build/konversi gagal.' }
Write-Output ("   {0} berkas siap di .tmp-cf/site" -f (Get-ChildItem .tmp-cf/site -Recurse -File).Count)

if (-not ($Check -or $Deploy)) { return }

# Muat kredensial ke env proses ini saja (Docker -e NAMA meneruskannya tanpa menuliskan nilainya)
if (-not (Test-Path $EnvFile)) { throw "File kredensial tidak ada: $EnvFile" }
foreach ($line in Get-Content $EnvFile) {
  if ($line -match '^\s*(CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID)\s*=\s*(.+?)\s*$') {
    [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2].Trim('"', "'"), 'Process')
  }
}
if (-not $env:CLOUDFLARE_API_TOKEN -or -not $env:CLOUDFLARE_ACCOUNT_ID) { throw 'CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID tidak ada di .env' }

function Invoke-Wrangler([string]$wargs) {
  $ErrorActionPreference = 'Continue'
  docker run --rm -e CLOUDFLARE_API_TOKEN -e CLOUDFLARE_ACCOUNT_ID -e WRANGLER_SEND_METRICS=false -v "${root}/.tmp-cf/site:/site:ro" -w /tmp node:24-bookworm-slim sh -c "npx -y $wrangler $wargs" 2>&1 |
    ForEach-Object { "$_" } | Where-Object { $_ -notmatch 'npm notice' }
}

# Catatan: `wrangler whoami` gagal untuk token yang hanya punya izin Pages (butuh izin baca user) — itu normal.
Write-Output '== Cek akses Pages (daftar project)'
Invoke-Wrangler 'pages project list'

if (-not $Deploy) { return }

Write-Output "== Pastikan project '$ProjectName' ada"
$list = Invoke-Wrangler 'pages project list'
if (-not ($list -match "\b$ProjectName\b")) { Invoke-Wrangler "pages project create $ProjectName --production-branch main" }
Write-Output '== Deploy'
Invoke-Wrangler "pages deploy /site --project-name $ProjectName --branch main --commit-dirty=true"
