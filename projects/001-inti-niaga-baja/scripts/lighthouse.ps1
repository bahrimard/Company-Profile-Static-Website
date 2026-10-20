# Lighthouse mobile pada build PRODUKSI (indexable) yang disajikan Apache nyata.
# Container Lighthouse berbagi jaringan dengan Apache uji, sehingga diakses sebagai http://localhost
# (Chrome menganggapnya secure context; tanpa itu audit HTTPS/COOP gagal hanya karena pengujian lewat http).
# Penyesuaian khusus pengukuran: `upgrade-insecure-requests`, HSTS, dan aturan paksa-HTTPS dibuang dari SALINAN .htaccess.
# Syarat: Docker Desktop berjalan. Pertama kali: image alat ukur dibuat (unduh Chromium, bisa belasan menit).
# Jalankan: powershell -File scripts/lighthouse.ps1
$ErrorActionPreference = "Continue"
Set-Location (Split-Path $PSScriptRoot -Parent)
$root = (Get-Location).Path
$out = "$root/.tmp-apache/lh-report"
New-Item -ItemType Directory -Force $out | Out-Null
Get-ChildItem $out -Filter "lh-*.json" -ErrorAction SilentlyContinue | ForEach-Object { [IO.File]::Delete($_.FullName) }

docker image inspect inb-lighthouse 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "== Membuat image alat ukur inb-lighthouse (sekali saja)"
  docker build -t inb-lighthouse -f scripts/lighthouse.Dockerfile scripts 2>&1 | Select-Object -Last 3
}

Write-Host "== Build produksi untuk pengukuran (SITE_URL=http://localhost)"
docker compose run --rm --no-deps -e SITE_URL="http://localhost" -e SITE_LAUNCHED=true app node_modules/.bin/eleventy --output=.tmp-apache/lh/ 2>&1 | Out-Null
$ht = "$root/.tmp-apache/lh/.htaccess"
if (-not (Test-Path $ht)) { throw "Build gagal" }
$t = Get-Content $ht -Raw
$t = $t -replace "; upgrade-insecure-requests", ""
$t = [regex]::Replace($t, "(?m)^\s*Header always set Strict-Transport-Security.*$", "")
$t = [regex]::Replace($t, "(?ms)^\s*# --- 2\) Paksa HTTPS.*?(?=^\s*# --- 3\))", "")
if ($t -match "Paksa HTTPS|%\{HTTPS\}") { throw "Aturan HTTPS gagal dibuang dari salinan .htaccess" }
[IO.File]::WriteAllText($ht, $t, (New-Object Text.UTF8Encoding($false)))

docker rm -f inb-apache 2>&1 | Out-Null
docker run -d --name inb-apache -v "$root/.tmp-apache/lh:/usr/local/apache2/htdocs:ro" -v "$root/scripts/apache-test.conf:/usr/local/apache2/conf/httpd.conf:ro" httpd:2.4 | Out-Null
Start-Sleep -Seconds 2
try {
  Write-Host "== Lighthouse (6 halaman)"
  docker run --rm --network container:inb-apache -v "${out}:/out" -v "$root/scripts/lighthouse.sh:/run.sh:ro" inb-lighthouse sh /run.sh 2>&1 | Select-Object -Last 5
} finally {
  docker rm -f inb-apache 2>&1 | Out-Null
}

Write-Host ""
Write-Host "== Ringkasan"
foreach ($f in Get-ChildItem $out -Filter "lh-*.json" | Sort-Object Name) {
  $j = Get-Content $f.FullName -Raw | ConvertFrom-Json
  $c = $j.categories
  $a = $j.audits
  "{0,-34} Perf {1,3}  A11y {2,3}  BP {3,3}  SEO {4,3} | LCP {5} CLS {6} TBT {7} FCP {8} SI {9}" -f $f.BaseName, [int]($c.performance.score * 100), [int]($c.accessibility.score * 100), [int]($c.'best-practices'.score * 100), [int]($c.seo.score * 100), $a.'largest-contentful-paint'.displayValue, $a.'cumulative-layout-shift'.displayValue, $a.'total-blocking-time'.displayValue, $a.'first-contentful-paint'.displayValue, $a.'speed-index'.displayValue
  foreach ($k in $c.PSObject.Properties) {
    foreach ($ref in $k.Value.auditRefs) {
      $au = $a.($ref.id)
      if ($null -ne $au.score -and $au.score -lt 0.9 -and $ref.weight -gt 0) { "    - [{0}] {1}: {2} (skor {3})" -f $k.Name, $ref.id, $au.title, $au.score }
    }
  }
}
