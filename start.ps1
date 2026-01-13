# Start AdaptiveFi Application
# This script starts both backend and frontend servers

Write-Host "Starting AdaptiveFi Application..." -ForegroundColor Cyan
Write-Host ""

# Get the script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Check if backend directory exists
if (-not (Test-Path ".\backend")) {
    Write-Host "Backend directory not found!" -ForegroundColor Red
    exit 1
}

# Check if node_modules exists in backend
if (-not (Test-Path ".\backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

Write-Host "Starting Backend Server..." -ForegroundColor Green
# Start backend in a new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath\backend'; Write-Host 'Backend Server Starting...' -ForegroundColor Green; npm run dev"

# Wait a bit for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Check if package.json exists in root (for frontend)
if (Test-Path ".\package.json") {
    Write-Host "Starting Frontend Server..." -ForegroundColor Magenta
    # Start frontend in a new PowerShell window
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; Write-Host 'Frontend Server Starting...' -ForegroundColor Magenta; npm run dev"
} else {
    Write-Host "Frontend package.json not found in root directory" -ForegroundColor Yellow
}

# Wait for services to fully start
Write-Host "Waiting for services to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Open browser
Write-Host "Opening browser..." -ForegroundColor Cyan
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "Application started successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API: http://localhost:4000/api" -ForegroundColor White
Write-Host "Frontend UI: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "To stop the servers, close both PowerShell windows" -ForegroundColor Gray
Write-Host ""
