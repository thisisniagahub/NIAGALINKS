# NIAGALINKS Quick Setup Script for Vercel
Write-Host "=== NIAGALINKS VERCEL SETUP ===" -ForegroundColor Cyan

$VERCEL_TOKEN = "wW2MKGa6IsTvd18gAXoBPDKs"
$PROJECT_NAME = "niagalinks"

Write-Host "`nSetting up environment variables..." -ForegroundColor Yellow

# Environment variables to set
$envVars = @{
    "DATABASE_URL" = "mongodb+srv://niagauser:NiagaPass2025@cluster0.xwqmz.mongodb.net/niagalinks?retryWrites=true&w=majority"
    "NEXTAUTH_URL" = "https://niagalinks.vercel.app"
    "NEXTAUTH_SECRET" = "niagalinks_super_secret_key_32_chars_2025"
    "NEXTAUTH_JWT_SECRET" = "niagalinks_jwt_secret_key_32_chars_2025"
    "NODE_ENV" = "production"
    "NEXT_PUBLIC_BASE_URL" = "https://niagalinks.vercel.app"
    "GOOGLE_CLIENT_ID" = "dummy-google-client-id"
    "GOOGLE_CLIENT_SECRET" = "dummy-google-secret"
    "GITHUB_CLIENT_ID" = "dummy-github-client-id"
    "GITHUB_CLIENT_SECRET" = "dummy-github-secret"
}

# Set environment variables using Vercel CLI
foreach ($key in $envVars.Keys) {
    Write-Host "Setting $key..." -ForegroundColor Gray
    $value = $envVars[$key]
    & vercel env add $key production --token $VERCEL_TOKEN --yes < <(echo $value) 2>$null
}

Write-Host "`nDeploying to Vercel..." -ForegroundColor Yellow
& vercel --prod --token $VERCEL_TOKEN --yes

Write-Host "`n✅ Setup Complete!" -ForegroundColor Green
Write-Host "Your app should be live at: https://niagalinks.vercel.app" -ForegroundColor Cyan
