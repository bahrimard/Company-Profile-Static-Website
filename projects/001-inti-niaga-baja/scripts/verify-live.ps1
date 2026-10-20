# Verifikasi situs yang SUDAH diunggah (domain asli) + redirect di situs lama. Hanya membaca (HTTP GET), tidak mengubah apa pun.
#   powershell -File scripts/verify-live.ps1 -Domain contoh.co.id -OldDomain niagabajacipacung.com
# Gladi bersih lokal (tanpa TLS / tanpa situs lama):
#   powershell -File scripts/verify-live.ps1 -Domain contoh.co.id -BaseUrl http://localhost:8082 -Mode demo -SkipOld
# Parameter: -Mode launch (produksi, default) | demo (pra-rilis: harus noindex)
param(
  [Parameter(Mandatory = $true)][string]$Domain,
  [string]$OldDomain = "niagabajacipacung.com",
  [ValidateSet("launch", "demo")][string]$Mode = "launch",
  [string]$BaseUrl = "",
  [switch]$SkipOld
)
$ErrorActionPreference = "Continue"
Set-Location (Split-Path $PSScriptRoot -Parent)
$root = (Get-Location).Path
$canon = "https://$Domain"
$base = if ($BaseUrl) { $BaseUrl.TrimEnd("/") } else { $canon }
$local = [bool]$BaseUrl
$pass = 0; $fail = 0; $warn = 0

function Check($name, $ok, $detail = "") { if ($ok) { $script:pass++; Write-Host "  PASS  $name" } else { $script:fail++; Write-Host "  FAIL  $name  $detail" -ForegroundColor Red } }
function Warn($msg) { $script:warn++; Write-Host "  WARN  $msg" -ForegroundColor Yellow }

function Req($url, $hdrs = @{}) {
  $r = [Net.HttpWebRequest]::Create($url)
  $r.AllowAutoRedirect = $false; $r.UserAgent = "verify-live"; $r.Timeout = 20000
  foreach ($k in $hdrs.Keys) { if ($k -eq "Host") { $r.Host = $hdrs[$k] } else { $r.Headers[$k] = $hdrs[$k] } }
  try { $resp = $r.GetResponse() }
  catch [Net.WebException] { $resp = $_.Exception.Response; if (-not $resp) { return [pscustomobject]@{ Status = 0; H = @{}; Body = ""; Error = $_.Exception.Message; Cert = $null } } }
  $h = @{}; foreach ($k in $resp.Headers.AllKeys) { $h[$k] = $resp.Headers[$k] }
  $body = ""; try { $sr = New-Object IO.StreamReader($resp.GetResponseStream()); $body = $sr.ReadToEnd(); $sr.Close() } catch {}
  [pscustomobject]@{ Status = [int]$resp.StatusCode; H = $h; Body = $body; Error = ""; Cert = $r.ServicePoint.Certificate }
}

Write-Host "== Verifikasi $Mode untuk $Domain  (basis: $base)"

# 1. Halaman utama, TLS, redirect HTTP/WWW
$landing = Req "$base/"
Check "beranda 200" ($landing.Status -eq 200) "status=$($landing.Status) $($landing.Error)"
if (-not $local) {
  if ($landing.Cert) { $exp = [datetime]::Parse($landing.Cert.GetExpirationDateString()); $days = [int]($exp - (Get-Date)).TotalDays; Check "sertifikat TLS berlaku ≥ 14 hari (sisa $days hari)" ($days -ge 14) }
  $x = Req "http://$Domain/"
  Check "HTTP → HTTPS satu lompatan ke domain kanonik" (($x.Status -eq 301) -and ($x.H["Location"] -eq "$canon/")) "status=$($x.Status) location=$($x.H['Location'])"
  $x = Req "https://www.$Domain/"
  if ($x.Status -eq 0) { Warn "www.$Domain tidak merespons (DNS/SSL untuk www belum diatur?)" } else { Check "www → host kanonik" (($x.Status -eq 301) -and ($x.H["Location"] -eq "$canon/")) "status=$($x.Status) location=$($x.H['Location'])" }
}

# 2. Header keamanan
$h = $landing.H
$csp = [string]$h["Content-Security-Policy"]
Check "CSP: script-src 'self' tanpa unsafe-*" (($csp -match "script-src 'self'") -and ($csp -notmatch "unsafe-")) $csp
Check "CSP: frame-ancestors 'none', object-src 'none'" (($csp -match "frame-ancestors 'none'") -and ($csp -match "object-src 'none'"))
Check "X-Content-Type-Options nosniff" ($h["X-Content-Type-Options"] -eq "nosniff")
Check "X-Frame-Options DENY" ($h["X-Frame-Options"] -eq "DENY")
Check "Referrer-Policy & Permissions-Policy & COOP diset" (($h["Referrer-Policy"]) -and ($h["Permissions-Policy"]) -and ($h["Cross-Origin-Opener-Policy"]))
if ($Mode -eq "launch") {
  if (-not $local) { Check "HSTS aktif" ($h["Strict-Transport-Security"] -match "max-age=\d{7,}") }
  Check "tanpa X-Robots-Tag noindex" (-not $h.ContainsKey("X-Robots-Tag"))
  Check "CSP: upgrade-insecure-requests" ($csp -match "upgrade-insecure-requests")
} else {
  Check "X-Robots-Tag noindex (demo)" ($h["X-Robots-Tag"] -match "noindex")
}
Check "HTML: Cache-Control no-cache" ($h["Cache-Control"] -match "no-cache")

# 3. robots + sitemap
$rb = Req "$base/robots.txt"
if ($Mode -eq "launch") { Check "robots.txt: Allow + Sitemap domain kanonik" (($rb.Body -match "Allow: /") -and ($rb.Body -match [regex]::Escape("Sitemap: $canon/sitemap.xml"))) } else { Check "robots.txt demo: Disallow semua" ($rb.Body -match "Disallow: /") }
$sm = Req "$base/sitemap.xml"
$locs = [regex]::Matches($sm.Body, "<loc>([^<]+)</loc>") | ForEach-Object { $_.Groups[1].Value }
Check "sitemap.xml ≥ 40 URL, semuanya di $canon/" (($locs.Count -ge 40) -and (@($locs | Where-Object { -not $_.StartsWith("$canon/") }).Count -eq 0)) "jumlah=$($locs.Count)"

# 4. Halaman kunci + isi
$paths = "/", "/produk/", "/kategori/baja-ringan/", "/produk/besi-hollow-kotak/", "/artikel/", "/kontak/", "/daftar-penawaran/", "/kalkulator-berat/", "/tentang-kami/", "/kebijakan-privasi/", "/galeri/"
foreach ($p in $paths) {
  $r = Req "$base$p"
  $ok = ($r.Status -eq 200) -and ($r.Body -match [regex]::Escape("<link rel=`"canonical`" href=`"$canon$p`">")) -and ($r.Body -match 'application/ld\+json') -and ($r.Body -match 'og:image')
  if ($Mode -eq "launch") { $ok = $ok -and ($r.Body -match 'content="index, follow') -and ($r.Body -notmatch 'Versi demo') -and ($r.Body -notmatch 'niagabajacisoka') } else { $ok = $ok -and ($r.Body -match 'content="noindex') }
  Check "halaman $p (200, canonical, JSON-LD, OG, robots)" $ok "status=$($r.Status)"
}
$nf = Req "$base/tidak-ada-halaman-ini/"
Check "404 kustom (tanpa jalur server/versi)" (($nf.Status -eq 404) -and ($nf.Body -match "Halaman tidak ditemukan") -and ($nf.Body -notmatch "public_html|/home/|Stack trace"))

# 5. Aset ber-hash + OG image
$css = [regex]::Match($landing.Body, 'href="(/assets/css/main\.[0-9a-f]{10}\.css)"').Groups[1].Value
$js = [regex]::Match($landing.Body, 'src="(/assets/js/site\.[0-9A-Za-z]{8}\.js)"').Groups[1].Value
$og = [regex]::Match($landing.Body, 'property="og:image" content="https?://[^/]+(/[^"]+)"').Groups[1].Value
foreach ($a in $css, $js) { $r = Req "$base$a"; Check "aset $a (200, immutable)" (($r.Status -eq 200) -and ($r.H["Cache-Control"] -match "immutable")) "status=$($r.Status) cc=$($r.H['Cache-Control'])" }
$r = Req "$base$og"; Check "gambar OG $og (200, image/jpeg)" (($r.Status -eq 200) -and ($r.H["Content-Type"] -match "image/jpeg"))

# 6. Berkas yang tidak boleh terlayani
foreach ($p in "/.htaccess", "/.git/config", "/.env", "/_deploy/htaccess-situs-lama.txt", "/assets/img/") { $r = Req "$base$p"; Check "tidak terlayani: $p" ($r.Status -in 403, 404) "status=$($r.Status)" }

# 7. Redirect di SITUS LAMA → situs baru
if (-not $SkipOld -and -not $local) {
  Write-Host "== Redirect situs lama ($OldDomain)"
  $cfg = Get-Content "$root/src/_data/redirects.json" -Raw | ConvertFrom-Json
  foreach ($rule in $cfg.rules) {
    $url = "https://$OldDomain" + $(if ($rule.from -eq "/") { "/" } else { $rule.from }) + $(if ($rule.query) { "?" + $rule.query } else { "" })
    $r = Req $url
    Check "301 $($rule.from)$(if ($rule.query) { '?' + $rule.query })" (($r.Status -eq 301) -and ($r.H["Location"] -eq "$canon$($rule.to)")) "status=$($r.Status) location=$($r.H['Location'])"
  }
  foreach ($g in $cfg.gone) { $r = Req ("https://$OldDomain" + $g + "login.php"); Check "410 $g" ($r.Status -eq 410) "status=$($r.Status)" }
} elseif (-not $local) { Warn "redirect situs lama dilewati (-SkipOld)" }

Write-Host ""
Write-Host "Hasil: $pass lolos, $fail gagal, $warn peringatan"
if ($fail -gt 0) { exit 1 }
