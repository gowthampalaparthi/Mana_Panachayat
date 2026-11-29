# ==============================================================================
# OUR VILLAGE PANCHAYAT - LOCAL WEB SERVER (PHP & PowerShell Dual Support)
# Launches PHP built-in web server if PHP is present, or falls back to PowerShell
# ==============================================================================

$port = 8080
$baseDir = $PSScriptRoot

if (-not (Test-Path $baseDir)) {
    $baseDir = Get-Location
}

# 1. Detect PHP (XAMPP or System PATH)
$phpExe = "c:\xampp\php\php.exe"
if (-not (Test-Path $phpExe)) {
    $phpCmd = Get-Command php -ErrorAction SilentlyContinue
    if ($phpCmd) { $phpExe = $phpCmd.Source }
}

if (Test-Path $phpExe) {
    Write-Host "==========================================================================" -ForegroundColor Green
    Write-Host "  OUR VILLAGE PANCHAYAT (మా గ్రామ పంచాయతీ) - PHP & MySQL Web Portal" -ForegroundColor Yellow
    Write-Host "==========================================================================" -ForegroundColor Green
    Write-Host "  Using PHP Engine: $phpExe" -ForegroundColor Cyan
    Write-Host "  Server URL:       http://localhost:$port/" -ForegroundColor Green
    Write-Host "  Database Status:  MySQL (village_panchayat_db)" -ForegroundColor Cyan
    Write-Host "  Press Ctrl+C in this terminal window to stop the server." -ForegroundColor DarkYellow
    Write-Host "==========================================================================" -ForegroundColor Green

    # Launch PHP Built-in Web Server
    Set-Location $baseDir
    & $phpExe -S "localhost:$port" -t $baseDir
    exit
}

# 2. Pure PowerShell HTTP Listener Fallback (For static viewing if PHP is absent)
$prefixLocalhost = "http://localhost:$port/"
$prefixIp = "http://127.0.0.1:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefixLocalhost)
$listener.Prefixes.Add($prefixIp)

try {
    $listener.Start()
    Write-Host "==========================================================================" -ForegroundColor Green
    Write-Host "  OUR VILLAGE PANCHAYAT (మా గ్రామ పంచాయతీ) - PowerShell Static Mode" -ForegroundColor Yellow
    Write-Host "==========================================================================" -ForegroundColor Green
    Write-Host "  Server running at: $prefixLocalhost" -ForegroundColor Cyan
    Write-Host "  Press Ctrl+C in this terminal window to stop the server." -ForegroundColor DarkYellow
    Write-Host "==========================================================================" -ForegroundColor Green

    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
            $request = $context.Request
            $response = $context.Response

            $rawUrl = $request.Url.LocalPath
            if ($rawUrl -eq "/" -or $rawUrl -eq "") {
                $rawUrl = "/index.html"
            }

            $localPath = Join-Path $baseDir ($rawUrl.TrimStart('/'))
            $localPath = [System.IO.Path]::GetFullPath($localPath)

            if ((Test-Path $localPath) -and ($localPath.StartsWith($baseDir))) {
                $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
                $mime = "application/octet-stream"
                switch ($ext) {
                    ".html" { $mime = "text/html; charset=utf-8" }
                    ".htm"  { $mime = "text/html; charset=utf-8" }
                    ".css"  { $mime = "text/css; charset=utf-8" }
                    ".js"   { $mime = "application/javascript; charset=utf-8" }
                    ".json" { $mime = "application/json; charset=utf-8" }
                    ".png"  { $mime = "image/png" }
                    ".jpg"  { $mime = "image/jpeg" }
                    ".jpeg" { $mime = "image/jpeg" }
                    ".svg"  { $mime = "image/svg+xml" }
                    ".ico"  { $mime = "image/x-icon" }
                }

                $bytes = [System.IO.File]::ReadAllBytes($localPath)
                $response.ContentType = $mime
                $response.ContentLength64 = $bytes.Length
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $response.StatusCode = 404
                $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 - File Not Found")
                $response.ContentLength64 = $notFound.Length
                $response.OutputStream.Write($notFound, 0, $notFound.Length)
            }
            $response.Close()
        } catch {
            try { if ($response) { $response.Close() } } catch {}
        }
    }
} catch {
    Write-Host "Server stopped: $_" -ForegroundColor Red
} finally {
    try { $listener.Stop() } catch {}
    try { $listener.Close() } catch {}
}
