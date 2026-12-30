# Clone front end cua dezon.vn: tai HTML cac trang, CSS, JS, anh, font va doi link ve ban local.
# Cach dung: powershell -ExecutionPolicy Bypass -File tools\clone.ps1 -Out site [-PerGroup 2] [-Extra "/du-an/abc/","/tp/xyz/"]
param(
  [Parameter(Mandatory=$true)][string]$Out,
  [int]$PerGroup = 2,
  [string[]]$Extra = @(),
  [string]$ExtraFile = ''   # file text, moi dong 1 duong dan trang (vd: /du-an/abc/)
)
if ($ExtraFile) { $Extra += @(Get-Content -Encoding UTF8 $ExtraFile | ForEach-Object { $_.Trim() } | Where-Object { $_ }) }
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Web
$Base = 'https://dezon.vn'
$Hosts = 'dezon\.vn|fonts\.gstatic\.com|fonts\.googleapis\.com'
$AssetExt = '\.(css|js|mjs|png|jpe?g|gif|svg|webp|avif|ico|bmp|woff2?|ttf|otf|eot|json|webmanifest|mp4|webm|mp3|pdf|xml)$'
$Utf8 = New-Object Text.UTF8Encoding $false
$UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
$Out = [IO.Path]::GetFullPath($Out)
New-Item -ItemType Directory -Force $Out | Out-Null

function Get-Bytes([string]$url) {
  $wc = New-Object Net.WebClient
  $wc.Headers['User-Agent'] = $UA
  return $wc.DownloadData($url)
}

# URL tuyet doi -> duong dan local (tinh tu goc site, dang /a/b.css)
function Get-LocalWebPath([string]$url) {
  $u = [Uri]$url
  $p = [Uri]::UnescapeDataString($u.AbsolutePath)
  if ($u.Host -eq 'fonts.googleapis.com') {
    $h = [BitConverter]::ToString((New-Object Security.Cryptography.MD5CryptoServiceProvider).ComputeHash($Utf8.GetBytes($u.Query))).Replace('-','').Substring(0,10)
    return "/_ext/fonts.googleapis.com$($p.TrimEnd('/'))-$h.css"
  }
  if ($u.Host -ne 'dezon.vn') { $p = "/_ext/$($u.Host)$p" }
  return $p
}
function Get-FilePath([string]$webPath) {
  $wp = $webPath
  if ($wp.EndsWith('/')) { $wp += 'index.html' }
  return Join-Path $Out ($wp.TrimStart('/').Replace('/', '\'))
}
function Get-LongPath([string]$f) { return "\\?\" + $f }
function Save-Text([string]$webPath, [string]$text) {
  $f = Get-FilePath $webPath
  [void][IO.Directory]::CreateDirectory((Get-LongPath (Split-Path $f)))
  [IO.File]::WriteAllText((Get-LongPath $f), $text, $Utf8)
}

# Chuan hoa 1 URL tim thay trong noi dung -> URL tuyet doi (bo &amp;, \/), hoac $null
function Normalize([string]$raw) {
  $s = $raw.Replace('\/', '/')
  $s = [Web.HttpUtility]::HtmlDecode($s)
  if ($s.StartsWith('//')) { $s = 'https:' + $s }
  $s = $s -replace '^http://', 'https://'
  $s = $s.TrimEnd(',', ';', '.')
  $s = ($s -split '#')[0]
  return $s
}
function Is-Asset([string]$absUrl) {
  $u = [Uri]$absUrl
  if ($u.Host -eq 'fonts.googleapis.com') { return $true }
  return ($u.AbsolutePath -match $AssetExt)
}
function Strip-Query([string]$absUrl) {
  $u = [Uri]$absUrl
  if ($u.Host -eq 'fonts.googleapis.com') { return $absUrl }
  return "https://$($u.Host)$($u.AbsolutePath)"
}

$UrlRx = [regex]('(?<![\w:/])(?:https?:)?(?:\\/|/)(?:\\/|/)(?:' + $Hosts + ')(?:(?:\\/|/)[^\s"''<>()\\`]*(?:\\/[^\s"''<>()\\`]*)*)?')
$RootRelRx = [regex]'(?:src|href|data-src|content)\s*=\s*["''](/(?!/)[^"''\s>]*)'
$CssUrlRx = [regex]'url\(\s*["'']?([^"''\)]+?)["'']?\s*\)|@import\s+["'']([^"'']+)["'']'

function Find-Urls([string]$text) {
  $set = New-Object 'System.Collections.Generic.HashSet[string]'
  foreach ($m in $UrlRx.Matches($text)) {
    $v = $m.Value -replace '(&quot;|&#0?39;|&#x27;).*$', ''
    try { [void]$set.Add((Normalize $v)) } catch {}
  }
  foreach ($m in $RootRelRx.Matches($text)) {
    try { [void]$set.Add((Normalize ($Base + $m.Groups[1].Value))) } catch {}
  }
  return $set
}

# ---------- Buoc 1: chon trang ----------
Write-Host "Tai trang chu..."
$homeHtml = $Utf8.GetString((Get-Bytes "$Base/"))
$pageSet = New-Object 'System.Collections.Generic.List[string]'
$pageSet.Add('/')
$groups = @{}
$skip = '^(wp-content|wp-includes|wp-admin|wp-json|icons|feed|xmlrpc)'
foreach ($abs in (Find-Urls $homeHtml)) {
  try { $u = [Uri]$abs } catch { continue }
  if ($u.Host -ne 'dezon.vn' -or (Is-Asset $abs) -or $u.Query) { continue }
  $p = $u.AbsolutePath
  if (-not $p.EndsWith('/')) { $p += '/' }
  $segs = $p.Trim('/').Split('/')
  if ($p -eq '/' -or $segs[0] -match $skip) { continue }
  if ($pageSet.Contains($p)) { continue }
  if ($segs.Count -eq 1) { $pageSet.Add($p); continue }
  $g = $segs[0]
  $limit = if ($g -eq 'business') { 20 } else { $PerGroup }
  if (-not $groups.ContainsKey($g)) { $groups[$g] = 0 }
  if ($groups[$g] -lt $limit) { $groups[$g]++; $pageSet.Add($p) }
}
foreach ($e in $Extra) { $p = $e; if (-not $p.EndsWith('/')) { $p += '/' }; if (-not $pageSet.Contains($p)) { $pageSet.Add($p) } }
Write-Host "So trang se clone: $($pageSet.Count)"

# ---------- Buoc 2: tai HTML ----------
$pages = [ordered]@{}
$okPages = New-Object 'System.Collections.Generic.HashSet[string]'
foreach ($p in $pageSet) {
  try {
    $html = if ($p -eq '/') { $homeHtml } else { $Utf8.GetString((Get-Bytes ($Base + $p))) }
    $pages[$p] = $html; [void]$okPages.Add($p)
    Write-Host "  [trang] $p"
  } catch { Write-Warning "  Loi tai trang $p : $($_.Exception.Message)" }
}

# ---------- Buoc 3: tai tai nguyen (CSS de quy) ----------
$queue = New-Object 'System.Collections.Generic.Queue[string]'
$seen = New-Object 'System.Collections.Generic.HashSet[string]'
$okAssets = New-Object 'System.Collections.Generic.HashSet[string]'
$textAssets = @{}   # webPath -> abs url (css/js can rewrite)
function Enqueue-From([string]$text) {
  foreach ($abs in (Find-Urls $text)) {
    try { if (Is-Asset $abs) { $k = Strip-Query $abs; if ($seen.Add($k)) { $queue.Enqueue($k) } } } catch {}
  }
}
foreach ($h in $pages.Values) { Enqueue-From $h }
# Link tuong doi theo trang (vd: assets/lp.css, ../assets/lp.css, apply.js)
$RelRx = [regex]'(?:src|href|data-src)\s*=\s*["'']((?![a-z]+:|/|#|\$\{)[^"''\s>]+)["'']'
foreach ($p in $pages.Keys) {
  foreach ($m in $RelRx.Matches($pages[$p])) {
    try {
      $full = Normalize ([Uri]::new([Uri]($Base + $p), $m.Groups[1].Value).AbsoluteUri)
      if (Is-Asset $full) { $k = Strip-Query $full; if ($seen.Add($k)) { $queue.Enqueue($k) } }
    } catch {}
  }
}

$n = 0
while ($queue.Count -gt 0) {
  $abs = $queue.Dequeue()
  $wp = Get-LocalWebPath $abs
  $f = Get-FilePath $wp
  try {
    if (-not [IO.File]::Exists((Get-LongPath $f))) {
      $bytes = Get-Bytes $abs
      [void][IO.Directory]::CreateDirectory((Get-LongPath (Split-Path $f)))
      [IO.File]::WriteAllBytes((Get-LongPath $f), $bytes)
    }
    [void]$okAssets.Add($abs); $n++
    if ($n % 50 -eq 0) { Write-Host "  da tai $n tai nguyen, con $($queue.Count) trong hang doi" }
    if ($wp -match '\.(css|js|json|webmanifest)$') {
      $textAssets[$wp] = $abs
      $txt = [IO.File]::ReadAllText((Get-LongPath $f), $Utf8)
      if ($wp -match '\.css$') {
        foreach ($m in $CssUrlRx.Matches($txt)) {
          $r = if ($m.Groups[1].Success) { $m.Groups[1].Value } else { $m.Groups[2].Value }
          $r = $r.Trim()
          if ($r -match '^(data:|#|about:)') { continue }
          if ($r.StartsWith('/_ext/')) { continue }   # da doi sang local o lan chay truoc
          try {
            $full = Normalize ([Uri]::new([Uri]$abs, $r).AbsoluteUri)
            if (([Uri]$full).Host -match "^($Hosts)$") { $k = Strip-Query $full; if ($seen.Add($k)) { $queue.Enqueue($k) } }
          } catch {}
        }
      }
      if ($wp -match '\.(css|json|webmanifest)$') { Enqueue-From $txt }
    }
  } catch { Write-Warning "  Loi tai $abs : $($_.Exception.Message)" }
}
Write-Host "Tai nguyen tai thanh cong: $($okAssets.Count) / $($seen.Count)"

# ---------- Buoc 4: doi link sang local ----------
$evaluator = {
  param($m)
  $v = $m.Value
  $tail = ''
  $mm = [regex]::Match($v, '(&quot;|&#0?39;|&#x27;).*$')
  if ($mm.Success) { $tail = $mm.Value; $v = $v.Substring(0, $mm.Index) }
  $escaped = $v.Contains('\/')
  try { $abs = Normalize $v; $u = [Uri]$abs } catch { return $m.Value }
  $trailIdx = ([regex]::Match($v, '[,;.]*$')).Index
  $trail = $v.Substring($trailIdx)
  # giu phan #anchor cua link goc (Normalize da bo no de so khop)
  $body = $v.Substring(0, $trailIdx)
  $hm = [regex]::Match($body, '(?<!&)#')   # bo qua thuc the HTML nhu &#038;
  $frag = if ($hm.Success) { $body.Substring($hm.Index) } else { '' }
  $local = $null
  if (Is-Asset $abs) {
    $k = Strip-Query $abs
    if ($okAssets.Contains($k)) { $local = Get-LocalWebPath $k; if ($u.Host -eq 'dezon.vn' -and $u.Query) { $local += $u.Query } }
  } elseif ($u.Host -eq 'dezon.vn') {
    $p = $u.AbsolutePath; if (-not $p.EndsWith('/')) { $p += '/' }
    if ($okPages.Contains($p)) { $local = $u.AbsolutePath + $u.Query }
  }
  if (-not $local) { return $m.Value }
  # giu nguyen &amp; trong query neu ban goc dung &amp;
  if ($v.Contains('&amp;')) { $local = $local.Replace('&', '&amp;') }
  elseif ($v.Contains('&#038;')) { $local = $local.Replace('&', '&#038;') }
  $local = [Uri]::EscapeUriString($local).Replace('%25', '%')
  if ($escaped) { $local = $local.Replace('/', '\/') }
  return $local + $frag + $trail + $tail
}
function Rewrite([string]$text) { return $UrlRx.Replace($text, [Text.RegularExpressions.MatchEvaluator]$evaluator) }

foreach ($p in $pages.Keys) {
  $h = (Rewrite $pages[$p]).Replace('src="https://www.googletagmanager.com/', 'type="text/plain" data-clone-disabled-src="https://www.googletagmanager.com/')
  Save-Text $p $h
}
foreach ($wp in $textAssets.Keys) {
  $f = Get-FilePath $wp
  $t = [IO.File]::ReadAllText((Get-LongPath $f), $Utf8)
  $nt = Rewrite $t
  if ($nt -ne $t) { [IO.File]::WriteAllText((Get-LongPath $f), $nt, $Utf8) }
}

$okPages | Sort-Object | Set-Content -Encoding UTF8 (Join-Path $Out '_pages.txt')
Write-Host "XONG. $($okPages.Count) trang, $($okAssets.Count) tai nguyen -> $Out"
