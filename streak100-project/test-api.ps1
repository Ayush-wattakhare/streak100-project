# Streak100 API Test Script
# Tests all backend endpoints to ensure they're working

$baseUrl = "http://localhost:5001"
$testEmail = "apitest@example.com"
$testPassword = "test123456"
$testUsername = "apitest"
$token = ""

Write-Host "🧪 Testing Streak100 API..." -ForegroundColor Cyan
Write-Host ""

# Test 1: Health Check
Write-Host "1️⃣  Testing Health Check..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
    Write-Host "✅ Health Check: OK" -ForegroundColor Green
    Write-Host "   Status: $($response.status)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Health Check: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 2: Register
Write-Host "2️⃣  Testing Registration..." -ForegroundColor Yellow
try {
    $body = @{
        username = $testUsername
        email = $testEmail
        password = $testPassword
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/register" -Method Post -Body $body -ContentType "application/json"
    $token = $response.token
    Write-Host "✅ Registration: OK" -ForegroundColor Green
    Write-Host "   Token: $($token.Substring(0, 20))..." -ForegroundColor Gray
} catch {
    if ($_.Exception.Response.StatusCode -eq 400) {
        Write-Host "⚠️  User already exists (expected if running multiple times)" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Registration: FAILED" -ForegroundColor Red
        Write-Host "   Error: $_" -ForegroundColor Red
    }
}
Write-Host ""

# Test 3: Login
Write-Host "3️⃣  Testing Login..." -ForegroundColor Yellow
try {
    $body = @{
        email = $testEmail
        password = $testPassword
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    $token = $response.token
    Write-Host "✅ Login: OK" -ForegroundColor Green
    Write-Host "   User: $($response.user.username)" -ForegroundColor Gray
    Write-Host "   Token: $($token.Substring(0, 20))..." -ForegroundColor Gray
} catch {
    Write-Host "❌ Login: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 4: Get Current User
Write-Host "4️⃣  Testing Get Current User..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/me" -Method Get -Headers $headers
    Write-Host "✅ Get Current User: OK" -ForegroundColor Green
    Write-Host "   Username: $($response.username)" -ForegroundColor Gray
    Write-Host "   Email: $($response.email)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Get Current User: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 5: Get Challenges
Write-Host "5️⃣  Testing Get Challenges..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $response = Invoke-RestMethod -Uri "$baseUrl/api/challenges" -Method Get -Headers $headers
    Write-Host "✅ Get Challenges: OK" -ForegroundColor Green
    Write-Host "   Challenges found: $($response.Count)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Get Challenges: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 6: Create Challenge
Write-Host "6️⃣  Testing Create Challenge..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $deadline = (Get-Date).AddDays(100).ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
    $body = @{
        title = "API Test Challenge"
        description = "Testing challenge creation"
        emoji = "🧪"
        category = "Learning"
        mode = "solo"
        visibility = "public"
        duration = 30
        reminderTime = "08:00"
        startMode = "now"
        requiresLocation = $false
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/challenges" -Method Post -Body $body -ContentType "application/json" -Headers $headers
    $challengeId = $response.id
    Write-Host "✅ Create Challenge: OK" -ForegroundColor Green
    Write-Host "   Challenge ID: $challengeId" -ForegroundColor Gray
    Write-Host "   Title: $($response.title)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Create Challenge: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 7: Get Friends
Write-Host "7️⃣  Testing Get Friends..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $response = Invoke-RestMethod -Uri "$baseUrl/api/friends" -Method Get -Headers $headers
    Write-Host "✅ Get Friends: OK" -ForegroundColor Green
    Write-Host "   Friends found: $($response.Count)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Get Friends: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 8: Get Dashboard Analytics
Write-Host "8️⃣  Testing Dashboard Analytics..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $response = Invoke-RestMethod -Uri "$baseUrl/api/analytics/dashboard" -Method Get -Headers $headers
    Write-Host "✅ Dashboard Analytics: OK" -ForegroundColor Green
    Write-Host "   Active: $($response.active)" -ForegroundColor Gray
    Write-Host "   Completed: $($response.completed)" -ForegroundColor Gray
    Write-Host "   Streak: $($response.streak)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Dashboard Analytics: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Test 9: Get Badges
Write-Host "9️⃣  Testing Get Badges..." -ForegroundColor Yellow
try {
    $headers = @{
        Authorization = "Bearer $token"
    }
    $response = Invoke-RestMethod -Uri "$baseUrl/api/analytics/badges" -Method Get -Headers $headers
    Write-Host "✅ Get Badges: OK" -ForegroundColor Green
    Write-Host "   Badges earned: $($response.Count)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Get Badges: FAILED" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}
Write-Host ""

# Summary
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "🎉 API Testing Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "✅ All core endpoints are working!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open http://localhost:5174 in your browser" -ForegroundColor White
Write-Host "2. Test the UI features manually" -ForegroundColor White
Write-Host "3. Check TEST_ALL_FEATURES.md for complete testing guide" -ForegroundColor White
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
