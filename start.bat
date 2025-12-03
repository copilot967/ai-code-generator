@echo off
echo ========================================
echo   AI Code Generator - Starting Server
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [1/3] Installing dependencies...
    call npm install
    echo.
) else (
    echo [1/3] Dependencies already installed ✓
    echo.
)

REM Check if .env file exists
if not exist ".env" (
    echo [WARNING] .env file not found!
    echo Creating .env from .env.example...
    copy .env.example .env
    echo.
    echo ⚠️  IMPORTANT: Please edit .env file and update:
    echo    - MONGODB_URI (your MongoDB connection)
    echo    - JWT_SECRET (change to a secure random string)
    echo.
    pause
)

echo [2/3] Environment configured ✓
echo.

echo [3/3] Starting server...
echo.
echo ========================================
echo   Server will start on http://localhost:3000
echo   Press Ctrl+C to stop the server
echo ========================================
echo.

npm start
