[CmdletBinding()]
param(
  [ValidateRange(1024, 65535)]
  [int]$Port = 4173
)

$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot).TrimEnd([System.IO.Path]::DirectorySeparatorChar)
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$mimeTypes = @{
  '.css' = 'text/css; charset=utf-8'
  '.html' = 'text/html; charset=utf-8'
  '.ico' = 'image/x-icon'
  '.jpg' = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.js' = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.png' = 'image/png'
  '.svg' = 'image/svg+xml'
  '.webp' = 'image/webp'
}

try {
  $listener.Start()
  Write-Host "Read With Me is running at http://127.0.0.1:$Port/"
  Write-Host 'Press Ctrl+C to stop the local demo server.'

  while ($listener.Server.IsBound) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $requestLine = $reader.ReadLine()
      while (($headerLine = $reader.ReadLine()) -and $headerLine.Length -gt 0) { }

      $status = '200 OK'
      $contentType = 'text/plain; charset=utf-8'
      $body = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
      $method = ''
      if ($requestLine -match '^(GET|HEAD)\s+(\S+)\s+HTTP/1\.[01]$') {
        $method = $Matches[1]
        $requestPath = [Uri]::UnescapeDataString(($Matches[2] -split '\?', 2)[0]).TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($requestPath)) { $requestPath = 'index.html' }
        $requestPath = $requestPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
        $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $requestPath))
        $insideRoot = $filePath.StartsWith($root + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)

        if ($insideRoot -and (Test-Path -LiteralPath $filePath -PathType Container)) {
          $filePath = Join-Path $filePath 'index.html'
        }
        if ($insideRoot -and (Test-Path -LiteralPath $filePath -PathType Leaf)) {
          $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
          if ($mimeTypes.ContainsKey($extension)) { $contentType = $mimeTypes[$extension] }
          $body = [System.IO.File]::ReadAllBytes($filePath)
        } else {
          $status = '404 Not Found'
        }
      } elseif ($requestLine) {
        $status = '405 Method Not Allowed'
        $body = [System.Text.Encoding]::UTF8.GetBytes('Method Not Allowed')
      } else {
        $status = '400 Bad Request'
        $body = [System.Text.Encoding]::UTF8.GetBytes('Bad Request')
      }

      $responseHeaders = "HTTP/1.1 $status`r`nContent-Type: $contentType`r`nContent-Length: $($body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
      $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($responseHeaders)
      $stream.Write($headerBytes, 0, $headerBytes.Length)
      if ($method -ne 'HEAD') { $stream.Write($body, 0, $body.Length) }
      $stream.Flush()
      $reader.Dispose()
    } catch {
      # A browser may close a request while it is loading assets; accept the next request.
    } finally {
      $client.Dispose()
    }
  }
} finally {
  $listener.Stop()
}
