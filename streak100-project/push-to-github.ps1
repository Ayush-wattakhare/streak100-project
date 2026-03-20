# PowerShell script to push Streak100 to GitHub
# Run this script from the streak100-project directory

Write-Host "🚀 Streak100 - GitHub Push Script" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Git is not installed. Please install Git first." -ForegroundColor Red
    Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git is installed" -ForegroundColor Green

# Check if already a git repository
if (Test-Path ".git") {
    Write-Host "⚠️  Git repository already exists" -ForegroundColor Yellow
    $continue = Read-Host "Do you want to continue? (y/n)"
    if ($continue -ne "y") {
        Write-Host "Aborted." -ForegroundColor Red
        exit 0
    }
} else {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Cyan
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
}

Write-Host ""
Write-Host "📝 Please enter your GitHub repository details:" -ForegroundColor Cyan
$username = Read-Host "GitHub username"
$reponame = Read-Host "Repository name (default: streak100-project)"

if ([string]::IsNullOrWhiteSpace($reponame)) {
    $reponame = "streak100-project"
}

$remoteUrl = "https://github.com/$username/$reponame.git"

Write-Host ""
Write-Host "🔍 Checking for sensitive files..." -ForegroundColor Cyan

# Check if .env files exist and warn
if ((Test-Path "server/.env") -or (Test-Path "client/.env")) {
    Write-Host "⚠️  WARNING: .env files detected!" -ForegroundColor Yellow
    Write-Host "Make sure they are in .gitignore (they should be)" -ForegroundColor Yellow
}

# Verify .gitignore exists
if (-not (Test-Path ".gitignore")) {
    Write-Host "❌ .gitignore not found! Creating one..." -ForegroundColor Red
    @"
node_modules/
.env
dist/
.DS_Store
*.log
"@ | Out-File -FilePath ".gitignore" -Encoding UTF8
    Write-Host "✅ .gitignore created" -ForegroundColor Green
}

Write-Host ""
Write-Host "📦 Adding files to Git..." -ForegroundColor Cyan
git add .

Write-Host ""
Write-Host "📋 Files to be committed:" -ForegroundColor Cyan
git status --short

Write-Host ""
$commit = Read-Host "Do you want to commit these files? (y/n)"

if ($commit -ne "y") {
    Write-Host "Aborted." -ForegroundColor Red
    exit 0
}

Write-Host ""
Write-Host "💾 Creating commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Streak100 habit tracking app

- React frontend with Vite
- Node.js/Express backend
- Supabase database integration
- JWT authentication
- Responsive design for mobile and desktop
- Friend system and social features
- Challenge creation and tracking
- Real-time notifications"

Write-Host "✅ Commit created" -ForegroundColor Green

Write-Host ""
Write-Host "🔗 Adding remote repository..." -ForegroundColor Cyan
Write-Host "Remote URL: $remoteUrl" -ForegroundColor Gray

# Remove existing origin if it exists
git remote remove origin 2>$null

git remote add origin $remoteUrl
Write-Host "✅ Remote added" -ForegroundColor Green

Write-Host ""
Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "You may be prompted for your GitHub credentials" -ForegroundColor Yellow

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 SUCCESS! Your project is now on GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "View your repository at:" -ForegroundColor Cyan
    Write-Host "https://github.com/$username/$reponame" -ForegroundColor Blue
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Update README.md with your information" -ForegroundColor White
    Write-Host "2. Add screenshots (optional)" -ForegroundColor White
    Write-Host "3. Configure repository settings on GitHub" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "❌ Push failed. Please check the error message above." -ForegroundColor Red
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "- Repository doesn't exist on GitHub (create it first)" -ForegroundColor White
    Write-Host "- Authentication failed (check your credentials)" -ForegroundColor White
    Write-Host "- Remote already has commits (use git pull first)" -ForegroundColor White
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
