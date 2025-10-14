Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   TESTING ALL NIAGALINKS ENDPOINTS" -ForegroundColor Yellow
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:3000"
$results = @()

# Test endpoints
$endpoints = @(
    @{Path="/"; Name="Homepage"},
    @{Path="/login"; Name="Login Page"},
    @{Path="/register"; Name="Register Page"},
    @{Path="/admin"; Name="Admin Panel"},
    @{Path="/admin/analytics"; Name="Analytics"},
    @{Path="/admin/customize"; Name="Customize"},
    @{Path="/admin/settings"; Name="Settings"},
    @{Path="/templates"; Name="Templates"},
    @{Path="/qr-studio"; Name="QR Studio"},
    @{Path="/api/health"; Name="Health API"},
    @{Path="/api/hello"; Name="Hello API"},
    @{Path="/onboarding"; Name="Onboarding"},
    @{Path="/test-auth"; Name="Test Auth"},
    @{Path="/advanced-demo"; Name="Advanced Demo"},
    @{Path="/ai-demo"; Name="AI Demo"}
)

Write-Host "Testing Pages & APIs..." -ForegroundColor Yellow
Write-Host "------------------------" -ForegroundColor Gray
Write-Host ""

foreach ($endpoint in $endpoints) {
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl$($endpoint.Path)" -Method GET -UseBasicParsing -TimeoutSec 5
        $status = $response.StatusCode
        
        if ($status -eq 200) {
            Write-Host "✅ " -NoNewline -ForegroundColor Green
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "OK (200)" -ForegroundColor Green
        } else {
            Write-Host "⚠️ " -NoNewline -ForegroundColor Yellow
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "Status $status" -ForegroundColor Yellow
        }
        
        $results += @{
            Endpoint = $endpoint.Name
            Path = $endpoint.Path
            Status = $status
            Result = "Success"
        }
    }
    catch {
        $errorStatus = $_.Exception.Response.StatusCode.value__
        
        if ($errorStatus -eq 307 -or $errorStatus -eq 302) {
            Write-Host "🔒 " -NoNewline -ForegroundColor Blue
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "Protected (Redirect)" -ForegroundColor Blue
            $result = "Protected"
        }
        elseif ($errorStatus -eq 401) {
            Write-Host "🔐 " -NoNewline -ForegroundColor Cyan
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "Auth Required (401)" -ForegroundColor Cyan
            $result = "Auth Required"
        }
        elseif ($errorStatus -eq 404) {
            Write-Host "❌ " -NoNewline -ForegroundColor Red
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "Not Found (404)" -ForegroundColor Red
            $result = "Not Found"
        }
        else {
            Write-Host "⚠️ " -NoNewline -ForegroundColor Yellow
            Write-Host "$($endpoint.Name): " -NoNewline
            Write-Host "Error $errorStatus" -ForegroundColor Yellow
            $result = "Error"
        }
        
        $results += @{
            Endpoint = $endpoint.Name
            Path = $endpoint.Path
            Status = $errorStatus
            Result = $result
        }
    }
}

Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   API ENDPOINTS TEST" -ForegroundColor Yellow
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

# Test API endpoints with POST
$apiTests = @(
    @{Path="/api/links"; Method="GET"; Name="Get Links"},
    @{Path="/api/current"; Method="GET"; Name="Current User"},
    @{Path="/api/users/test"; Method="GET"; Name="Get User Profile"},
    @{Path="/api/analytics/views"; Method="GET"; Name="Analytics Views"},
    @{Path="/api/categories"; Method="GET"; Name="Categories"},
    @{Path="/api/qr/presets"; Method="GET"; Name="QR Presets"}
)

foreach ($api in $apiTests) {
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl$($api.Path)" -Method $api.Method -UseBasicParsing -TimeoutSec 5
        $status = $response.StatusCode
        
        if ($status -eq 200) {
            Write-Host "✅ " -NoNewline -ForegroundColor Green
            Write-Host "$($api.Name): " -NoNewline
            Write-Host "OK (200)" -ForegroundColor Green
        } else {
            Write-Host "⚠️ " -NoNewline -ForegroundColor Yellow
            Write-Host "$($api.Name): " -NoNewline
            Write-Host "Status $status" -ForegroundColor Yellow
        }
    }
    catch {
        $errorStatus = $_.Exception.Response.StatusCode.value__
        if ($errorStatus -eq 401) {
            Write-Host "🔐 " -NoNewline -ForegroundColor Cyan
            Write-Host "$($api.Name): " -NoNewline
            Write-Host "Auth Required (401)" -ForegroundColor Cyan
        }
        elseif ($errorStatus -eq 405) {
            Write-Host "⚠️ " -NoNewline -ForegroundColor Yellow
            Write-Host "$($api.Name): " -NoNewline
            Write-Host "Method Not Allowed (405)" -ForegroundColor Yellow
        }
        else {
            Write-Host "❌ " -NoNewline -ForegroundColor Red
            Write-Host "$($api.Name): " -NoNewline
            Write-Host "Error $errorStatus" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   TEST SUMMARY" -ForegroundColor Yellow
Write-Host "===============================================" -ForegroundColor Cyan

$successCount = ($results | Where-Object { $_.Result -eq "Success" }).Count
$protectedCount = ($results | Where-Object { $_.Result -eq "Protected" -or $_.Result -eq "Auth Required" }).Count
$errorCount = ($results | Where-Object { $_.Result -eq "Error" -or $_.Result -eq "Not Found" }).Count

Write-Host ""
Write-Host "✅ Accessible: $successCount endpoints" -ForegroundColor Green
Write-Host "🔒 Protected: $protectedCount endpoints" -ForegroundColor Blue
Write-Host "❌ Errors: $errorCount endpoints" -ForegroundColor Red
Write-Host ""

if ($errorCount -eq 0) {
    Write-Host "🎉 ALL SYSTEMS OPERATIONAL! 🎉" -ForegroundColor Green
} else {
    Write-Host "⚠️ Some endpoints need attention" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Server URL: $baseUrl" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
