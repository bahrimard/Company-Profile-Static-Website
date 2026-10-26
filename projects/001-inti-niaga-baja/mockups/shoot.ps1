# Screenshot satu halaman penuh (desktop/HP) lewat Edge headless + DevTools Protocol (tanpa Node/Playwright di host).
# Pakai: & mockups/shoot.ps1 -Out <folder> -Jobs 'd1-home-mob|/mockups/d1/home.html|390|m','d1-home-desk|/mockups/d1/home.html|1280|d'
# Format job: nama|path|lebar|m (mobile) atau d (desktop). Server mockup harus jalan di :8090 (lihat serve.mjs).
param([Parameter(Mandatory)][string]$Out, [Parameter(Mandatory)][string[]]$Jobs, [string]$Base = 'http://localhost:8090')
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Out | Out-Null
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$profileDir = Join-Path $env:TEMP "inb-shoot-$(Get-Random)"
$port = 9344
$proc = Start-Process $edge -PassThru -ArgumentList @('--headless', '--disable-gpu', '--hide-scrollbars', "--remote-debugging-port=$port", "--user-data-dir=$profileDir", 'about:blank')
$script:msgId = 0
function Cdp([string]$method, $params = @{}) {
  $script:msgId++; $id = $script:msgId
  $bytes = [Text.Encoding]::UTF8.GetBytes((@{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress))
  $script:ws.SendAsync((New-Object ArraySegment[byte] (, $bytes)), 'Text', $true, [Threading.CancellationToken]::None).Wait()
  $buf = New-Object byte[] 4194304
  while ($true) {
    $ms = New-Object IO.MemoryStream
    do { $r = $script:ws.ReceiveAsync((New-Object ArraySegment[byte] (, $buf)), [Threading.CancellationToken]::None).Result; $ms.Write($buf, 0, $r.Count) } while (-not $r.EndOfMessage)
    $msg = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
    if ($msg.id -eq $id) { if ($msg.error) { throw "$method gagal: $($msg.error.message)" }; return $msg.result }
  }
}
function Ev([string]$js) { (Cdp 'Runtime.evaluate' @{ expression = $js; awaitPromise = $true; returnByValue = $true }).result.value }
try {
  for ($i = 0; $i -lt 30; $i++) { try { $t = Invoke-RestMethod "http://127.0.0.1:$port/json" -TimeoutSec 2; break } catch { Start-Sleep -Milliseconds 500 } }
  $page = $t | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
  $script:ws = New-Object System.Net.WebSockets.ClientWebSocket
  $script:ws.ConnectAsync([Uri]$page.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()
  foreach ($j in $Jobs) {
    $name, $path, $w, $m, $mh = $j.Split("|"); $mobile = ($m -eq "m")
    Cdp 'Emulation.setDeviceMetricsOverride' @{ width = [int]$w; height = 900; deviceScaleFactor = 1; mobile = $mobile } | Out-Null
    Cdp 'Page.navigate' @{ url = "$Base$path" } | Out-Null
    for ($i = 0; $i -lt 60; $i++) { Start-Sleep -Milliseconds 300; if ((Ev 'document.readyState') -eq 'complete') { break } }
    Ev 'document.fonts.ready.then(()=>true)' | Out-Null; Start-Sleep -Milliseconds 700
    $h = [int](Ev 'Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)')
    $sw = [int](Ev 'document.documentElement.scrollWidth')
    if ($mh) { $h = [Math]::Min($h, [int]$mh) }
    Cdp 'Emulation.setDeviceMetricsOverride' @{ width = [int]$w; height = $h; deviceScaleFactor = 1; mobile = $mobile } | Out-Null
    Start-Sleep -Milliseconds 400
    $shot = Cdp 'Page.captureScreenshot' @{ format = 'png' }
    $file = Join-Path $Out "$name.png"
    [IO.File]::WriteAllBytes($file, [Convert]::FromBase64String($shot.data))
    if ($sw -gt [int]$w) { Write-Output (Ev "[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>$w+1).slice(0,6).map(e=>e.tagName+'.'+String(e.className.baseVal??e.className).slice(0,60)+' '+Math.round(e.getBoundingClientRect().right)).join(' | ')") }
    Write-Output ("{0,-18} {1}x{2} (scrollWidth {3}{4})" -f $name, $w, $h, $sw, $(if ($sw -gt [int]$w) { ' OVERFLOW!' } else { '' }))
  }
} finally { if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force }; Remove-Item $profileDir -Recurse -Force -ErrorAction SilentlyContinue }
