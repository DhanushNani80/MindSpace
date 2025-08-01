# MindSpace Setup and Run Script
Write-Host "Setting up MindSpace Authentication System..." -ForegroundColor Green

# Navigate to project root
Set-Location "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace"

Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
Set-Location backend
npm install

Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location ..\frontend
npm install

Write-Host "Going back to project root..." -ForegroundColor Yellow
Set-Location ..

Write-Host "Setup complete! Starting the application..." -ForegroundColor Green
Write-Host "Backend will run on http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend will run on http://localhost:3000" -ForegroundColor Cyan

# Start both servers concurrently
npm run dev
