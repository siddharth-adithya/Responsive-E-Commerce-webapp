<#
.SYNOPSIS
  SIAD Mess - PowerShell Admin & Storefront CLI
.DESCRIPTION
  Restricted command-line control panel for SIAD Mess Storefront & Admin Console.
  Requires system owner verification (ad14h) + Admin PIN/Passkey.
#>

param(
    [switch]$BypassPin
)

$Host.UI.RawUI.WindowTitle = "SIAD Mess | PowerShell Admin Console"
$ProjectRoot = $PSScriptRoot
$StandaloneHtml = Join-Path $ProjectRoot "standalone-preview\index.html"
$ServeScript = Join-Path $ProjectRoot "serve.ps1"
$Port = 5500
$ServerUrl = "http://localhost:$Port/"

$AuthorizedUsers = @("ad14h", "ad14h@siadmess.com", "ad14h@campus.edu", "admin@siadmess.com")
# Load optional local secrets file (git-ignored) or environment variables
$LocalSecretsFile = Join-Path $ProjectRoot "admin-secrets.ps1"
if (Test-Path $LocalSecretsFile) { . $LocalSecretsFile }
$ValidPasskeys = @($env:SIAD_ADMIN_PIN, $env:SIAD_ADMIN_PASSKEY) | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
$CurrentWindowsUser = $env:USERNAME

function Show-Banner {
    Clear-Host
    Write-Host "================================================================" -ForegroundColor DarkYellow
    Write-Host "   ____  ___    _    ____    __  __                             " -ForegroundColor Yellow
    Write-Host "  / ___||_ _|  / \  |  _ \  |  \/  | ___  ___ ___               " -ForegroundColor Yellow
    Write-Host "  \___ \ | |  / _ \ | | | | | |\/| |/ _ \/ __/ __|              " -ForegroundColor DarkYellow
    Write-Host "   ___) || | / ___ \| |_| | | |  | |  __/\__ \__ \              " -ForegroundColor Red
    Write-Host "  |____/|___/_/   \_\____/  |_|  |_|\___||___/___/              " -ForegroundColor Red
    Write-Host "                                                                "
    Write-Host "   Artisanal Campus Kitchen & Bags Storefront - Admin CLI       " -ForegroundColor Cyan
    Write-Host "================================================================" -ForegroundColor DarkYellow
    Write-Host "  Owner: ad14h  |  Detected Windows User: $CurrentWindowsUser" -ForegroundColor Gray
    Write-Host ""
}

function Invoke-AdminGatekeeper {
    if ($BypassPin -and ($AuthorizedUsers -contains $CurrentWindowsUser.ToLower())) {
        Write-Host "[OK] Auto-verified local owner '$CurrentWindowsUser'." -ForegroundColor Green
        return $true
    }

    $identity = Read-Host "Enter Admin ID"
    if ([string]::IsNullOrWhiteSpace($identity) -or ($AuthorizedUsers -notcontains $identity.Trim().ToLower())) {
        Write-Host ""
        Write-Host "[DENIED] '$identity' is NOT in the SIAD Mess Admin Whitelist." -ForegroundColor Red
        return $false
    }

    if ($ValidPasskeys.Count -eq 0) {
        Write-Host ""
        Write-Host "[SETUP] No admin passkey configured. Set `$env:SIAD_ADMIN_PIN or create git-ignored admin-secrets.ps1." -ForegroundColor Yellow
        return $false
    }

    $securePin = Read-Host "Enter Admin PIN or Master Passkey" -AsSecureString
    $bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePin)
    $plainPin = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
    [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

    if ($ValidPasskeys -notcontains $plainPin.Trim()) {
        Write-Host ""
        Write-Host "[DENIED] Invalid Admin PIN or Passkey." -ForegroundColor Red
        return $false
    }

    Write-Host ""
    Write-Host "[VERIFIED] Welcome to SIAD Mess Admin Console, $identity!" -ForegroundColor Green
    Start-Sleep -Milliseconds 600
    return $true
}

function Get-CatalogSummary {
    if (-not (Test-Path $StandaloneHtml)) {
        Write-Host "[ERROR] Could not find $StandaloneHtml" -ForegroundColor Red
        return
    }
    $content = Get-Content $StandaloneHtml -Raw
    $titles = [regex]::Matches($content, 'title:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
    $prices = [regex]::Matches($content, 'price:\s*(\d+)') | ForEach-Object { $_.Groups[1].Value }

    Write-Host ""
    Write-Host "=== Seed Catalog Snapshot (standalone-preview/index.html) ===" -ForegroundColor Cyan
    $count = [Math]::Min($titles.Count, $prices.Count)
    for ($i = 0; $i -lt $count; $i++) {
        Write-Host ("  {0,2}. {1,-48} Rs. {2}" -f ($i + 1), $titles[$i], $prices[$i]) -ForegroundColor White
    }
    Write-Host "=============================================================" -ForegroundColor Cyan
    Write-Host ""
}

function Start-StorefrontServer {
    param([string]$TargetHash = "")
    $url = if ($TargetHash) { "$ServerUrl$TargetHash" } else { $ServerUrl }
    $alreadyRunning = $false
    try {
        $conn = Test-NetConnection -ComputerName "localhost" -Port $Port -WarningAction SilentlyContinue
        $alreadyRunning = $conn.TcpTestSucceeded
    } catch {
        $alreadyRunning = $false
    }

    if ($alreadyRunning) {
        Write-Host "[INFO] Server already listening on $ServerUrl - opening browser..." -ForegroundColor Green
        Start-Process $url
    } elseif (Test-Path $ServeScript) {
        Write-Host "[START] Launching HTTP server on $ServerUrl ..." -ForegroundColor Cyan
        Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", "`"$ServeScript`""
        if ($TargetHash) {
            Start-Sleep -Seconds 1
            Start-Process $url
        }
    } else {
        Write-Host "[WARN] serve.ps1 not found; opening standalone HTML directly." -ForegroundColor Yellow
        Start-Process "$StandaloneHtml$TargetHash"
    }
}

# --- Entry Point ---
Show-Banner
if (-not (Invoke-AdminGatekeeper)) {
    Write-Host "Press any key to exit..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

while ($true) {
    Show-Banner
    Write-Host "  [1] Launch Storefront (Local File)" -ForegroundColor White
    Write-Host "  [2] Start HTTP Server & Open Storefront (http://localhost:$Port)" -ForegroundColor White
    Write-Host "  [3] Open Admin Console Directly (#/admin)" -ForegroundColor Yellow
    Write-Host "  [4] Open Bags Category Directly (#/bags)" -ForegroundColor White
    Write-Host "  [5] Inspect Seed Catalog Items" -ForegroundColor White
    Write-Host "  [6] Show Admin Credentials & Whitelist" -ForegroundColor White
    Write-Host "  [7] Show Browser localStorage Reset Instructions" -ForegroundColor White
    Write-Host "  [Q] Exit" -ForegroundColor DarkGray
    Write-Host ""

    $choice = Read-Host "Select an option"
    switch ($choice.ToUpper()) {
        "1" {
            Write-Host "Opening $StandaloneHtml ..." -ForegroundColor Green
            Start-Process $StandaloneHtml
        }
        "2" {
            Start-StorefrontServer
        }
        "3" {
            Start-StorefrontServer -TargetHash "#/admin"
        }
        "4" {
            Start-StorefrontServer -TargetHash "#/bags"
        }
        "5" {
            Get-CatalogSummary
            Read-Host "Press Enter to continue"
        }
        "6" {
            Write-Host ""
            Write-Host "=== SIAD Mess Admin Whitelist ===" -ForegroundColor Yellow
            Write-Host "  Owner ID    : ad14h" -ForegroundColor White
            Write-Host "  Passkey Src : Env vars (SIAD_ADMIN_PIN / SIAD_ADMIN_PASSKEY) or admin-secrets.ps1" -ForegroundColor Cyan
            Write-Host "  Whitelisted : $($AuthorizedUsers -join ', ')" -ForegroundColor Cyan
            Write-Host "=================================" -ForegroundColor Yellow
            Write-Host ""
            Read-Host "Press Enter to continue"
        }
        "7" {
            Write-Host ""
            Write-Host "To reset customized products/auth in your browser DevTools Console (F12):" -ForegroundColor Cyan
            Write-Host "  localStorage.removeItem('siad_products_state');" -ForegroundColor Yellow
            Write-Host "  localStorage.removeItem('siad_admin_authenticated');" -ForegroundColor Yellow
            Write-Host "  location.reload();" -ForegroundColor Yellow
            Write-Host ""
            Read-Host "Press Enter to continue"
        }
        "Q" {
            Write-Host "Closing SIAD Mess Admin CLI. Goodbye!" -ForegroundColor Cyan
            exit 0
        }
        default {
            Write-Host "Invalid selection. Please choose 1-7 or Q." -ForegroundColor Red
            Start-Sleep -Seconds 1
        }
    }
}
