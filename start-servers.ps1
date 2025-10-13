#!/usr/bin/env pwsh
# LibreLinks Server Startup Script

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Starting LibreLinks/NiagaLinks Servers" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan

# Start MongoDB if not running
Write-Host "`n[1/3] Checking MongoDB..." -ForegroundColor Yellow
$mongoRunning = Get-Process mongod -ErrorAction SilentlyContinue
if (-not $mongoRunning) {
    Write-Host "Starting MongoDB..." -ForegroundColor Yellow
    Start-Process mongod -WindowStyle Hidden
    Start-Sleep -Seconds 2
} else {
    Write-Host "MongoDB is already running ✓" -ForegroundColor Green
}

# Push database schema
Write-Host "`n[2/3] Syncing database schema..." -ForegroundColor Yellow
cd $PSScriptRoot
npm run db:push

# Start Next.js development server
Write-Host "`n[3/3] Starting Next.js development server..." -ForegroundColor Yellow
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "Server will be available at:" -ForegroundColor Green
Write-Host "→ http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Optional: Run 'npm run db:studio' in another terminal for Prisma Studio" -ForegroundColor Gray
Write-Host "==================================================" -ForegroundColor Cyan

# Start the dev server
npm run dev
