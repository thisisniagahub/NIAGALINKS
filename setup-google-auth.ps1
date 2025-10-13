#!/usr/bin/env pwsh
# Google OAuth Setup Helper for LibreLinks

Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "   Google OAuth Setup for LibreLinks/NiagaLinks" -ForegroundColor Green
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
}

Write-Host "📋 STEP-BY-STEP INSTRUCTIONS:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1️⃣  OPEN Google Cloud Console:" -ForegroundColor Cyan
Write-Host "   👉 " -NoNewline
Write-Host "https://console.cloud.google.com/" -ForegroundColor Blue
Start-Process "https://console.cloud.google.com/"
Write-Host ""

Write-Host "2️⃣  CREATE NEW PROJECT:" -ForegroundColor Cyan
Write-Host "   - Click 'Select a project' → 'New Project'"
Write-Host "   - Project name: LibreLinks or NiagaLinks"
Write-Host "   - Click 'Create'"
Write-Host ""
Write-Host "Press Enter when done..." -ForegroundColor Gray
Read-Host

Write-Host "3️⃣  ENABLE APIs:" -ForegroundColor Cyan
Write-Host "   - Go to 'APIs & Services' → 'Library'"
Write-Host "   - Search and enable: 'Google+ API' or 'People API'"
Write-Host ""
Write-Host "Press Enter when done..." -ForegroundColor Gray
Read-Host

Write-Host "4️⃣  CONFIGURE OAuth CONSENT SCREEN:" -ForegroundColor Cyan
Write-Host "   - Go to 'APIs & Services' → 'OAuth consent screen'"
Write-Host "   - Choose 'External'"
Write-Host "   - App name: LibreLinks"
Write-Host "   - User support email: Your email"
Write-Host "   - Add scopes: email, profile, openid"
Write-Host "   - Save and continue through all steps"
Write-Host ""
Write-Host "Press Enter when done..." -ForegroundColor Gray
Read-Host

Write-Host "5️⃣  CREATE CREDENTIALS:" -ForegroundColor Cyan
Write-Host "   - Go to 'APIs & Services' → 'Credentials'"
Write-Host "   - Click 'Create Credentials' → 'OAuth client ID'"
Write-Host "   - Application type: Web application"
Write-Host "   - Name: LibreLinks Web Client"
Write-Host ""

Write-Host "6️⃣  ADD THESE EXACT URLs:" -ForegroundColor Yellow
Write-Host ""
Write-Host "   Authorized JavaScript origins:" -ForegroundColor Cyan
Write-Host "   ✅ http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "   Authorized redirect URIs:" -ForegroundColor Cyan
Write-Host "   ✅ http://localhost:3000/api/auth/callback/google" -ForegroundColor Green
Write-Host ""
Write-Host "   Click 'CREATE'" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Enter when done..." -ForegroundColor Gray
Read-Host

Write-Host "7️⃣  COPY YOUR CREDENTIALS:" -ForegroundColor Cyan
Write-Host ""
$clientId = Read-Host "   Paste your Client ID here"
$clientSecret = Read-Host "   Paste your Client Secret here"

# Update .env file
Write-Host ""
Write-Host "Updating .env file..." -ForegroundColor Yellow

$envContent = Get-Content ".env" -Raw

# Update Google credentials
$envContent = $envContent -replace 'GOOGLE_CLIENT_ID=".*?"', "GOOGLE_CLIENT_ID=`"$clientId`""
$envContent = $envContent -replace 'GOOGLE_CLIENT_SECRET=".*?"', "GOOGLE_CLIENT_SECRET=`"$clientSecret`""

# Ensure NextAuth secrets are set
if ($envContent -notmatch 'NEXTAUTH_SECRET=".+"') {
    Write-Host "Generating NextAuth secret..." -ForegroundColor Yellow
    $secret = [System.Convert]::ToBase64String((1..32 | ForEach-Object {Get-Random -Maximum 256}))
    $envContent = $envContent -replace 'NEXTAUTH_SECRET=".*?"', "NEXTAUTH_SECRET=`"$secret`""
}

if ($envContent -notmatch 'NEXTAUTH_JWT_SECRET=".+"') {
    Write-Host "Generating JWT secret..." -ForegroundColor Yellow
    $jwtSecret = [System.Convert]::ToBase64String((1..32 | ForEach-Object {Get-Random -Maximum 256}))
    $envContent = $envContent -replace 'NEXTAUTH_JWT_SECRET=".*?"', "NEXTAUTH_JWT_SECRET=`"$jwtSecret`""
}

Set-Content ".env" $envContent

Write-Host ""
Write-Host "===================================================" -ForegroundColor Green
Write-Host "   ✅ Google OAuth Setup Complete!" -ForegroundColor Green
Write-Host "===================================================" -ForegroundColor Green
Write-Host ""

Write-Host "🔄 Restarting server to apply changes..." -ForegroundColor Yellow
Write-Host ""

# Kill existing Node processes on port 3000
Get-Process node -ErrorAction SilentlyContinue | Where-Object {
    $_.Id -in (Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue).OwningProcess
} | Stop-Process -Force

Start-Sleep -Seconds 2

# Start the server
Write-Host "Starting development server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev"

Start-Sleep -Seconds 5

Write-Host ""
Write-Host "🎉 DONE! Test your setup:" -ForegroundColor Green
Write-Host "   1. Open: " -NoNewline
Write-Host "http://localhost:3000/login" -ForegroundColor Blue
Write-Host "   2. Click 'Continue with Google'"
Write-Host "   3. You should see Google's login page"
Write-Host ""

Start-Process "http://localhost:3000/login"
