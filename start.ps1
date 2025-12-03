# AI Code Generator - PowerShell Start Script

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  AI Code Generator - Starting Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "[1/3] Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
} else {
    Write-Host "[1/3] Dependencies already installed ✓" -ForegroundColor Green
    Write-Host ""
}

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "[WARNING] .env file not found!" -ForegroundColor Red
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Please edit .env file and update:" -ForegroundColor Yellow
    Write-Host "   - MONGODB_URI (your MongoDB connection)" -ForegroundColor Yellow
    Write-Host "   - JWT_SECRET (change to a secure random string)" -ForegroundColor Yellow
    Write-Host ""
    Pause
}

Write-Host "[2/3] Environment configured ✓" -ForegroundColor Green
Write-Host ""

Write-Host "[3/3] Starting server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Server will start on http://localhost:3000" -ForegroundColor Green
Write-Host "  Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

npm start
