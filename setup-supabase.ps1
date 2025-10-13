#!/usr/bin/env pwsh
# Supabase Setup Helper for LibreLinks

Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "     Supabase Setup untuk LibreLinks/NiagaLinks" -ForegroundColor Green
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Supabase adalah PERCUMA dan lebih mudah dari Google OAuth!" -ForegroundColor Yellow
Write-Host ""

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
}

Write-Host "📋 LANGKAH-LANGKAH SETUP:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1️⃣  BUKA Supabase (PERCUMA):" -ForegroundColor Cyan
Write-Host "   👉 " -NoNewline
Write-Host "https://supabase.com" -ForegroundColor Blue
Start-Process "https://supabase.com"
Write-Host ""
Write-Host "   - Click 'Start your project'"
Write-Host "   - Sign up guna GitHub atau email"
Write-Host ""
Write-Host "Press Enter selepas create account..." -ForegroundColor Gray
Read-Host

Write-Host "2️⃣  CREATE NEW PROJECT:" -ForegroundColor Cyan
Write-Host "   - Click 'New project'"
Write-Host "   - Name: librelinks"
Write-Host "   - Database Password: (simpan password ini!)"
Write-Host "   - Region: Singapore (untuk Malaysia)"
Write-Host "   - Click 'Create new project'"
Write-Host "   - TUNGGU 1-2 minit untuk project ready"
Write-Host ""
Write-Host "Press Enter selepas project ready..." -ForegroundColor Gray
Read-Host

Write-Host "3️⃣  COPY API KEYS:" -ForegroundColor Cyan
Write-Host "   - Pergi ke Settings → API"
Write-Host "   - Copy 2 benda ini:"
Write-Host ""

Write-Host "Masukkan maklumat Supabase anda:" -ForegroundColor Yellow
Write-Host ""
$supabaseUrl = Read-Host "   Project URL (https://xxxxx.supabase.co)"
$supabaseAnonKey = Read-Host "   Anon/Public Key (panjang, starts with eyJ...)"

# Validate inputs
if ($supabaseUrl -notmatch "\.supabase\.co") {
    Write-Host "⚠️  Warning: URL should end with .supabase.co" -ForegroundColor Yellow
}

if ($supabaseAnonKey.Length -lt 50) {
    Write-Host "⚠️  Warning: Anon key seems too short" -ForegroundColor Yellow
}

# Update .env file
Write-Host ""
Write-Host "Updating .env file..." -ForegroundColor Yellow

$envContent = Get-Content ".env" -Raw

# Add or update Supabase credentials
if ($envContent -notmatch "NEXT_PUBLIC_SUPABASE_URL") {
    $envContent += "`n# Supabase Configuration`n"
    $envContent += "NEXT_PUBLIC_SUPABASE_URL=`"$supabaseUrl`"`n"
    $envContent += "NEXT_PUBLIC_SUPABASE_ANON_KEY=`"$supabaseAnonKey`"`n"
} else {
    $envContent = $envContent -replace 'NEXT_PUBLIC_SUPABASE_URL=".*?"', "NEXT_PUBLIC_SUPABASE_URL=`"$supabaseUrl`""
    $envContent = $envContent -replace 'NEXT_PUBLIC_SUPABASE_ANON_KEY=".*?"', "NEXT_PUBLIC_SUPABASE_ANON_KEY=`"$supabaseAnonKey`""
}

Set-Content ".env" $envContent

Write-Host ""
Write-Host "4️⃣  ENABLE AUTHENTICATION:" -ForegroundColor Cyan
Write-Host "   Di Supabase Dashboard:"
Write-Host "   - Pergi ke Authentication → Providers"
Write-Host "   - Enable 'Email' untuk email/password login"
Write-Host "   - Enable 'Google' untuk Google login (automatic!)"
Write-Host "   - Enable 'GitHub' untuk GitHub login (automatic!)"
Write-Host ""
Write-Host "Press Enter selepas enable providers..." -ForegroundColor Gray
Read-Host

Write-Host ""
Write-Host "5️⃣  SET REDIRECT URLs:" -ForegroundColor Cyan
Write-Host "   Di Authentication → URL Configuration:"
Write-Host "   - Site URL: http://localhost:3000"
Write-Host "   - Add Redirect URL: http://localhost:3000/auth/callback"
Write-Host ""
Write-Host "Press Enter selepas set URLs..." -ForegroundColor Gray
Read-Host

# Test configuration
Write-Host ""
Write-Host "🧪 Testing Supabase connection..." -ForegroundColor Yellow
node test-supabase.js

Write-Host ""
Write-Host "===================================================" -ForegroundColor Green
Write-Host "   ✅ Supabase Setup SELESAI!" -ForegroundColor Green
Write-Host "===================================================" -ForegroundColor Green
Write-Host ""

Write-Host "🔄 Restarting server..." -ForegroundColor Yellow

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
Write-Host "🎉 SIAP! Test setup anda:" -ForegroundColor Green
Write-Host "   1. Buka: " -NoNewline
Write-Host "http://localhost:3000/login" -ForegroundColor Blue
Write-Host "   2. Try 'Demo Account' button"
Write-Host "   3. Atau sign up guna email"
Write-Host ""

Start-Process "http://localhost:3000/login"
