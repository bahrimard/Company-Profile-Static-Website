# Mengambil screenshot halaman & fitur situs Inti Niaga Baja untuk lampiran quotation.
# Syarat: dev server jalan di http://localhost:8001 (docker compose up di projects/001-inti-niaga-baja).
# Memakai Microsoft Edge headless lewat Chrome DevTools Protocol (tanpa Node/Playwright di host).
# Pakai: powershell -File quotation/src/capture-screenshots.ps1 [-Base http://localhost:8001]
param([string]$Base = 'http://localhost:8001')
$ErrorActionPreference = 'Stop'
$outDir = Join-Path (Split-Path $PSScriptRoot -Parent) 'screenshots'
New-Item -ItemType Directory -Force $outDir | Out-Null

$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
$profileDir = Join-Path $env:TEMP "inb-shot-$(Get-Random)"
$port = 9333
$proc = Start-Process $edge -PassThru -ArgumentList @('--headless', '--disable-gpu', '--hide-scrollbars', "--remote-debugging-port=$port", "--user-data-dir=$profileDir", 'about:blank')

$script:ws = $null
$script:msgId = 0
function Connect-Cdp {
  for ($i = 0; $i -lt 30; $i++) {
    try { $targets = Invoke-RestMethod "http://127.0.0.1:$port/json" -TimeoutSec 2; break } catch { Start-Sleep -Milliseconds 500 }
  }
  $page = $targets | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
  $script:ws = New-Object System.Net.WebSockets.ClientWebSocket
  $script:ws.Options.KeepAliveInterval = [TimeSpan]::FromSeconds(30)
  $script:ws.ConnectAsync([Uri]$page.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()
}
function Send-Cdp([string]$method, $params = @{}) {
  $script:msgId++
  $id = $script:msgId
  $json = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  $script:ws.SendAsync((New-Object ArraySegment[byte] (, $bytes)), 'Text', $true, [Threading.CancellationToken]::None).Wait()
  $buf = New-Object byte[] 1048576
  while ($true) {
    $ms = New-Object IO.MemoryStream
    do {
      $r = $script:ws.ReceiveAsync((New-Object ArraySegment[byte] (, $buf)), [Threading.CancellationToken]::None).Result
      $ms.Write($buf, 0, $r.Count)
    } while (-not $r.EndOfMessage)
    $msg = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
    if ($msg.id -eq $id) {
      if ($msg.error) { throw "$method gagal: $($msg.error.message)" }
      return $msg.result
    }
  }
}
function Eval([string]$js) {
  $r = Send-Cdp 'Runtime.evaluate' @{ expression = $js; awaitPromise = $true; returnByValue = $true }
  if ($r.exceptionDetails) { throw "JS error: $($r.exceptionDetails.exception.description)" }
  return $r.result.value
}
function Go([string]$path, [int]$w, [int]$h, [bool]$mobile = $false) {
  Send-Cdp 'Emulation.setDeviceMetricsOverride' @{ width = $w; height = $h; deviceScaleFactor = 1; mobile = $mobile } | Out-Null
  Send-Cdp 'Page.navigate' @{ url = "$Base$path" } | Out-Null
  for ($i = 0; $i -lt 60; $i++) {
    Start-Sleep -Milliseconds 300
    if ((Eval 'document.readyState') -eq 'complete') { break }
  }
  # tunggu font + gambar lazy, lalu matikan animasi supaya hasil stabil
  Eval "document.fonts.ready.then(()=>{const s=document.createElement('style');s.textContent='*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}';document.head.appendChild(s);document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');return true})" | Out-Null
  Start-Sleep -Milliseconds 900
}
function Save([string]$name, $result) {
  $file = Join-Path $outDir "$name.jpg"
  [IO.File]::WriteAllBytes($file, [Convert]::FromBase64String($result.data))
  Write-Output ("  {0,-28} {1,7:N0} KB" -f "$name.jpg", ((Get-Item $file).Length / 1KB))
}
# Screenshot viewport (bagian atas halaman)
function Shot([string]$name) {
  Eval 'window.scrollTo(0,0)' | Out-Null
  Save $name (Send-Cdp 'Page.captureScreenshot' @{ format = 'jpeg'; quality = 82 })
}
# Screenshot satu elemen (fitur), elemen fixed (tombol WA melayang, banner) disembunyikan
function ShotEl([string]$name, [string]$selector, [int]$pad = 16) {
  $rect = Eval @"
(()=>{for(const e of document.querySelectorAll('body *')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden'}
const el=document.querySelector('$selector');if(!el)return null;el.scrollIntoView({block:'start'});
const r=el.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}})()
"@
  if (-not $rect) { Write-Warning "Elemen tidak ditemukan: $selector ($name)"; return }
  Start-Sleep -Milliseconds 400
  $clip = @{ x = [Math]::Max(0, $rect.x - $pad); y = [Math]::Max(0, $rect.y - $pad); width = $rect.w + 2 * $pad; height = [Math]::Min($rect.h + 2 * $pad, 2400); scale = 1 }
  Save $name (Send-Cdp 'Page.captureScreenshot' @{ format = 'jpeg'; quality = 82; clip = $clip; captureBeyondViewport = $true })
  Eval "document.querySelectorAll('body *').forEach(e=>{if(e.style.visibility==='hidden')e.style.visibility=''})" | Out-Null
}

try {
  Connect-Cdp
  Send-Cdp 'Page.enable' | Out-Null
  $W = 1280; $H = 800
  $product = '/produk/besi-hollow-galvanis/'
  Write-Output "Capture dari $Base -> $outDir"

  # P1 Beranda
  Go '/' $W $H; Shot 'p01-beranda'
  ShotEl 'p01-kategori' '[aria-labelledby=kategori-judul]' 0
  ShotEl 'p01-unggulan' '[aria-labelledby=unggulan-judul]' 0
  ShotEl 'p01-layanan' '[aria-labelledby=layanan-judul]' 0
  ShotEl 'p01-testimoni' '[aria-labelledby=testimoni-judul]' 0
  Eval "(()=>{const s=document.querySelector('[data-area-select]');s.value='Tigaraksa';s.dispatchEvent(new Event('change'));return 1})()" | Out-Null
  ShotEl 'p01-cek-area' '[data-area-check]'
  Go '/' 390 844 $true; Shot 'p01-beranda-mobile'

  # P2 Katalog
  Go '/produk/' $W $H; Shot 'p02-katalog'
  Eval "(()=>{const q=document.querySelector('[data-f-q]');q.value='hollow';q.dispatchEvent(new Event('input',{bubbles:true}));return 1})()" | Out-Null
  Start-Sleep -Milliseconds 600
  Eval 'window.scrollTo(0,0)' | Out-Null
  ShotEl 'p02-katalog-filter' 'main' 0

  # P3 Detail produk + tambah ke daftar penawaran
  Go $product $W $H; Shot 'p03-produk'
  ShotEl 'p03-varian' '#ukuran' 0
  Eval "(()=>{const b=[...document.querySelectorAll('[data-quote-add]')];b.slice(0,3).forEach((x,i)=>{const q=x.closest('tr').querySelector('[data-qty]');q.value=String((i+1)*10);q.dispatchEvent(new Event('change'));x.click()});return b.length})()" | Out-Null
  Go '/produk/kanal-c-baja-ringan/' $W $H
  Eval "(()=>{const x=document.querySelector('[data-quote-add]');if(x){const q=x.closest('tr').querySelector('[data-qty]');q.value='25';q.dispatchEvent(new Event('change'));x.click()}return 1})()" | Out-Null

  # P4 Kategori
  Go '/kategori/pipa-besi-hollow/' $W $H; Shot 'p04-kategori'

  # P5 Daftar penawaran (terisi dari langkah P3)
  Go '/daftar-penawaran/' $W $H; Shot 'p05-penawaran'
  ShotEl 'p05-penawaran-isi' 'main' 0

  # P6 Kalkulator berat
  Go '/kalkulator-berat/' $W $H; Shot 'p06-kalkulator'
  Eval "(()=>{const s=document.querySelector('[data-calc-shape]');s.value='hollow';s.dispatchEvent(new Event('change'));return 1})()" | Out-Null
  ShotEl 'p06-kalkulator-hasil' 'div.wrap:has([data-calc])' 0

  # P7–P12
  Go '/tentang-kami/' $W $H; Shot 'p07-tentang'
  Go '/galeri/' $W $H; Shot 'p08-galeri'
  Go '/kontak/' $W $H; Shot 'p09-kontak'
  ShotEl 'p09-peta' '[aria-labelledby=peta-judul]'
  Go '/artikel/' $W $H; Shot 'p10-artikel'
  Go '/artikel/apa-itu-baja-ringan-pengertian-dan-keunggulannya/' $W $H; Shot 'p10-artikel-detail'
  Go '/kebijakan-privasi/' $W $H; Shot 'p11-privasi'
  Go '/halaman-yang-tidak-ada/' $W $H; Shot 'p12-404'
} finally {
  if ($script:ws) { $script:ws.Dispose() }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 800
  Remove-Item -Recurse -Force $profileDir -ErrorAction SilentlyContinue
}
