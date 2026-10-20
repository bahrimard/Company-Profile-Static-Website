# Menguji .htaccess hasil build pada Apache 2.4 NYATA (container httpd) — mode pra-rilis dan mode produksi.
# Syarat: Docker Desktop berjalan. Jalankan dari folder project:  powershell -File scripts/verify-htaccess.ps1
# Tidak mengubah apa pun di luar folder .tmp-apache/ dan dua container sementara (dihapus di akhir).
$ErrorActionPreference = "Continue" # docker menulis pesan status ke stderr; kegagalan diperiksa eksplisit di bawah
Set-Location (Split-Path $PSScriptRoot -Parent)
$root = (Get-Location).Path
$domain = "contoh.co.id"
$fail = 0
$pass = 0

function Check($name, $ok, $detail = "") {
  if ($ok) { $script:pass++; Write-Host "  PASS  $name" } else { $script:fail++; Write-Host "  FAIL  $name  $detail" -ForegroundColor Red }
}

function Req($url, $hdrs = @{}) {
  $r = [Net.HttpWebRequest]::Create($url)
  $r.AllowAutoRedirect = $false
  $r.UserAgent = "verify-htaccess"
  foreach ($k in $hdrs.Keys) { if ($k -eq "Host") { $r.Host = $hdrs[$k] } else { $r.Headers[$k] = $hdrs[$k] } }
  try { $resp = $r.GetResponse() } catch [Net.WebException] { $resp = $_.Exception.Response; if (-not $resp) { throw } }
  $h = @{}
  foreach ($k in $resp.Headers.AllKeys) { $h[$k] = $resp.Headers[$k] }
  $body = ""
  try { $sr = New-Object IO.StreamReader($resp.GetResponseStream()); $body = $sr.ReadToEnd(); $sr.Close() } catch {}
  [pscustomobject]@{ Status = [int]$resp.StatusCode; H = $h; Body = $body }
}

function Build($mode, $launched) {
  $out = ".tmp-apache/$mode/"
  docker compose run --rm --no-deps -e SITE_URL="https://$domain" -e SITE_LAUNCHED=$launched app node_modules/.bin/eleventy --output=$out 2>&1 | Out-Null
  if (-not (Test-Path "$root/.tmp-apache/$mode/.htaccess")) { throw "Build $mode gagal" }
}

function StartApache($name, $port, $mode) {
  docker rm -f $name 2>&1 | Out-Null
  docker run -d --name $name -p "${port}:80" -v "$root/.tmp-apache/${mode}:/usr/local/apache2/htdocs:ro" -v "$root/scripts/apache-test.conf:/usr/local/apache2/conf/httpd.conf:ro" httpd:2.4 | Out-Null
  for ($i = 0; $i -lt 20; $i++) { Start-Sleep -Milliseconds 500; try { $null = Req "http://localhost:$port/" ; return } catch {} }
  throw "Apache $name tidak merespons"
}

Write-Host "== Build (pra-rilis dan produksi, SITE_URL=https://$domain)"
Build "pre" "false"
Build "live" "true"
Write-Host "== Mulai Apache 2.4"
StartApache "inb-apache-pre" 8082 "pre"
StartApache "inb-apache-live" 8083 "live"
try {
  $syn = docker exec inb-apache-pre httpd -t 2>&1 | Out-String
  Check "sintaks konfigurasi Apache valid" ($syn -match "Syntax OK") $syn

  Write-Host "== PRA-RILIS (http://localhost:8082)"
  $css = (Get-ChildItem "$root/.tmp-apache/pre/assets/css" -Filter "main.*.css").Name
  $js = (Get-ChildItem "$root/.tmp-apache/pre/assets/js" -Filter "site.*.js").Name
  $r = Req "http://localhost:8082/"
  Check "beranda 200" ($r.Status -eq 200)
  Check "CSP: script-src 'self', tanpa unsafe-inline/eval" (($r.H["Content-Security-Policy"] -match "script-src 'self';") -and ($r.H["Content-Security-Policy"] -notmatch "unsafe")) $r.H["Content-Security-Policy"]
  Check "CSP: frame-ancestors none + object-src none" (($r.H["Content-Security-Policy"] -match "frame-ancestors 'none'") -and ($r.H["Content-Security-Policy"] -match "object-src 'none'"))
  Check "CSP pra-rilis tanpa upgrade-insecure-requests" ($r.H["Content-Security-Policy"] -notmatch "upgrade-insecure")
  Check "X-Content-Type-Options nosniff" ($r.H["X-Content-Type-Options"] -eq "nosniff")
  Check "X-Frame-Options DENY" ($r.H["X-Frame-Options"] -eq "DENY")
  Check "Referrer-Policy diset" ($r.H["Referrer-Policy"] -eq "strict-origin-when-cross-origin")
  Check "Permissions-Policy diset" ($r.H["Permissions-Policy"] -match "camera=\(\)")
  Check "X-Robots-Tag noindex (pra-rilis)" ($r.H["X-Robots-Tag"] -match "noindex")
  Check "tanpa HSTS di pra-rilis" (-not $r.H.ContainsKey("Strict-Transport-Security"))
  Check "HTML: Cache-Control no-cache" ($r.H["Cache-Control"] -match "no-cache")
  $c = Req "http://localhost:8082/assets/css/$css"
  Check "CSS ber-hash: immutable 1 tahun" ($c.H["Cache-Control"] -match "max-age=31536000" -and $c.H["Cache-Control"] -match "immutable") $c.H["Cache-Control"]
  $j = Req "http://localhost:8082/assets/js/$js"
  Check "JS ber-hash: immutable 1 tahun + tipe javascript" (($j.H["Cache-Control"] -match "immutable") -and ($j.H["Content-Type"] -match "javascript")) "$($j.H['Cache-Control']) | $($j.H['Content-Type'])"
  $f = Req "http://localhost:8082/assets/fonts/inter-latin-wght-normal.woff2"
  Check "font woff2: cache panjang + tipe font" (($f.H["Cache-Control"] -match "31536000") -and ($f.H["Content-Type"] -match "woff2"))
  $pi = Req "http://localhost:8082/assets/products-index.json"
  Check "products-index.json: no-cache + tipe json" (($pi.H["Cache-Control"] -match "no-cache") -and ($pi.H["Content-Type"] -match "json"))

  Write-Host "-- Redirect URL lama (satu lompatan, tujuan kanonik)"
  $cases = @(
    @("/index.php", "https://$domain/"), @("/about.php", "https://$domain/tentang-kami/"), @("/booking.php", "https://$domain/daftar-penawaran/"),
    @("/gallery.php", "https://$domain/galeri/"), @("/gallery.php?page=2", "https://$domain/galeri/"), @("/blog.php", "https://$domain/artikel/"), @("/contact.php", "https://$domain/kontak/"),
    @("/blog-single.php?id_artikel=10", "https://$domain/artikel/pusat-distributor-besi-baja-material-konstruksi-banten/"),
    @("/blog-single.php?id_artikel=7", "https://$domain/artikel/toko-besi-baja-solusi-material-konstruksi-masa-kini/"),
    @("/blog-single.php?id_artikel=8", "https://$domain/artikel/pengadaan-besi-baja-konstruksi-pengertian-manfaat-keunggulan/"),
    @("/blog-single.php?id_artikel=9", "https://$domain/artikel/apa-itu-baja-ringan-pengertian-dan-keunggulannya/"),
    @("/?page=2", "https://$domain/produk/"), @("/?blog_page=2", "https://$domain/artikel/")
  )
  foreach ($c2 in $cases) {
    $x = Req ("http://localhost:8082" + $c2[0])
    Check "301 $($c2[0])" (($x.Status -eq 301) -and ($x.H["Location"] -eq $c2[1])) "status=$($x.Status) location=$($x.H['Location'])"
  }
  $x = Req "http://localhost:8082/blog-single.php?id_artikel=999"
  Check "id artikel tak dikenal: 404 (bukan redirect, tanpa kebocoran path)" (($x.Status -eq 404) -and ($x.Body -notmatch "public_html|/home/")) "status=$($x.Status)"
  $x = Req "http://localhost:8082/blog-single.php?id_artikel=7&next=https://evil.example"
  Check "parameter tambahan tidak mengalihkan ke domain asing" ($x.Status -eq 404 -or $x.H["Location"] -notmatch "evil") "status=$($x.Status) location=$($x.H['Location'])"
  $x = Req "http://localhost:8082/administrator/login.php"
  Check "/administrator/* -> 410 Gone" ($x.Status -eq 410) "status=$($x.Status)"

  Write-Host "-- Penyembunyian & error"
  $x = Req "http://localhost:8082/.htaccess"; Check ".htaccess tidak bisa diunduh" ($x.Status -in 403, 404) "status=$($x.Status)"
  $x = Req "http://localhost:8082/.git/config"; Check ".git tidak bisa diakses" ($x.Status -in 403, 404) "status=$($x.Status)"
  $x = Req "http://localhost:8082/.env"; Check ".env tidak bisa diakses" ($x.Status -in 403, 404) "status=$($x.Status)"
  $x = Req "http://localhost:8082/_deploy/htaccess-situs-lama.txt"; Check "folder _deploy tidak terlayani" ($x.Status -eq 404) "status=$($x.Status)"
  $x = Req "http://localhost:8082/assets/img/"; Check "daftar direktori dimatikan" ($x.Status -in 403, 404) "status=$($x.Status)"
  $x = Req "http://localhost:8082/tidak-ada-halaman/"; Check "404 kustom (tanpa stack trace/versi)" (($x.Status -eq 404) -and ($x.Body -match "Halaman tidak ditemukan") -and ($x.H["Server"] -notmatch "\d")) "status=$($x.Status) server=$($x.H['Server'])"
  $x = Req "http://localhost:8082/produk/besi-hollow-kotak"; Check "tanpa slash -> 301 ke versi bergaris miring" ($x.Status -eq 301)
  $x = Req "http://localhost:8082/robots.txt"; Check "robots.txt pra-rilis: Disallow semua" ($x.Body -match "Disallow: /")

  Write-Host "== PRODUKSI (http://localhost:8083, Host: $domain)"
  $h = @{ Host = $domain }
  $x = Req "http://localhost:8083/produk/?q=hollow" $h
  Check "HTTP -> HTTPS kanonik, query dipertahankan, satu lompatan" (($x.Status -eq 301) -and ($x.H["Location"] -eq "https://$domain/produk/?q=hollow")) "status=$($x.Status) location=$($x.H['Location'])"
  $x = Req "http://localhost:8083/blog-single.php?id_artikel=7" $h
  Check "URL lama via HTTP: langsung ke URL baru HTTPS (bukan 2 lompatan)" (($x.Status -eq 301) -and ($x.H["Location"] -eq "https://$domain/artikel/toko-besi-baja-solusi-material-konstruksi-masa-kini/")) "location=$($x.H['Location'])"
  $hs = @{ Host = $domain; "X-Forwarded-Proto" = "https" }
  $x = Req "http://localhost:8083/" $hs
  Check "di balik proxy HTTPS: 200" ($x.Status -eq 200)
  Check "HSTS aktif" ($x.H["Strict-Transport-Security"] -match "max-age=31536000")
  Check "CSP produksi: upgrade-insecure-requests" ($x.H["Content-Security-Policy"] -match "upgrade-insecure-requests")
  Check "tanpa X-Robots-Tag noindex di produksi" (-not $x.H.ContainsKey("X-Robots-Tag"))
  $x = Req "http://localhost:8083/" @{ Host = "www.$domain"; "X-Forwarded-Proto" = "https" }
  Check "www -> host kanonik (satu lompatan)" (($x.Status -eq 301) -and ($x.H["Location"] -eq "https://$domain/")) "location=$($x.H['Location'])"
  $x = Req "http://localhost:8083/robots.txt" $hs
  Check "robots.txt produksi: Allow + Sitemap" (($x.Body -match "Allow: /") -and ($x.Body -match "Sitemap: https://$domain/sitemap.xml"))
  $x = Req "http://localhost:8083/sitemap.xml" $hs
  Check "sitemap.xml: 48 URL, semua di domain kanonik" ((([regex]::Matches($x.Body, "<loc>https://$([regex]::Escape($domain))/")).Count -eq 48))
} finally {
  docker rm -f inb-apache-pre inb-apache-live 2>&1 | Out-Null
}
Write-Host ""
Write-Host "Hasil: $pass lolos, $fail gagal"
if ($fail -gt 0) { exit 1 }
