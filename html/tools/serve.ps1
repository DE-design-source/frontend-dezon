# May chu tinh don gian de xem ban clone: powershell -ExecutionPolicy Bypass -File tools\serve.ps1 [-Root dezon-clone] [-Port 8080]
param([string]$Root = 'dezon-clone', [int]$Port = 8080)
$Root = [IO.Path]::GetFullPath($Root)
$mime = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8'
  '.mjs'='application/javascript'; '.json'='application/json'; '.webmanifest'='application/manifest+json'
  '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.gif'='image/gif'
  '.webp'='image/webp'; '.avif'='image/avif'; '.ico'='image/x-icon'; '.woff'='font/woff'; '.woff2'='font/woff2'
  '.ttf'='font/ttf'; '.otf'='font/otf'; '.eot'='application/vnd.ms-fontobject'; '.mp4'='video/mp4'; '.webm'='video/webm'
  '.pdf'='application/pdf'; '.xml'='application/xml'
}
$l = New-Object Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
Write-Host "Dang chay: http://localhost:$Port/  (Ctrl+C de dung)"
while ($l.IsListening) {
  $ctx = $l.GetContext()
  $res = $ctx.Response
  try {
    $p = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    $f = Join-Path $Root ($p.TrimStart('/').Replace('/', '\'))
    $LongP = { param($x) "\\?\" + $x }
    if ([IO.Directory]::Exists((& $LongP $f))) { $f = Join-Path $f 'index.html' }
    elseif (-not [IO.File]::Exists((& $LongP $f)) -and [IO.File]::Exists((& $LongP (Join-Path $f 'index.html')))) { $f = Join-Path $f 'index.html' }
    if ([IO.File]::Exists((& $LongP $f))) {
      $ext = [IO.Path]::GetExtension($f).ToLower()
      $res.ContentType = if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' }
      $b = [IO.File]::ReadAllBytes((& $LongP $f))
      $res.ContentLength64 = $b.Length
      $res.OutputStream.Write($b, 0, $b.Length)
    } else {
      $res.StatusCode = 404
      $b = [Text.Encoding]::UTF8.GetBytes("404 - khong co trong ban clone: $p")
      $res.OutputStream.Write($b, 0, $b.Length)
    }
  } catch {} finally { $res.Close() }
}
