# Simple zero-dependency HTTP server for SIAD Mess storefront
$port = 5500
$prefix = "http://localhost:$port/"
$root = Join-Path $PSScriptRoot "standalone-preview"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  SIAD Mess Storefront Server Running!" -ForegroundColor Cyan
Write-Host "  Open in Browser: $prefix" -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Green

Start-Process $prefix

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $path = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrEmpty($path)) { $path = "index.html" }
        $filePath = Join-Path $root $path

        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = "text/html; charset=utf-8"
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
        }
        $response.Close()
    }
} finally {
    $listener.Stop()
}
