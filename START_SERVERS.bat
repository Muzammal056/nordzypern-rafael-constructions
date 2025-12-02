@echo off
title Rafael Constructions - Starting Servers
color 0A
echo.
echo ========================================
echo   Rafael Constructions - Nordzypern.de
echo   Starting Backend and Frontend Servers
echo ========================================
echo.

REM Add Node.js to PATH
set PATH=%PATH%;C:\Program Files\nodejs

REM Check Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found
node --version
echo.

REM Check if in correct directory
if not exist "package.json" (
    echo [ERROR] package.json not found!
    echo Please run this script from the project directory.
    pause
    exit /b 1
)

REM Check dependencies
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo.
)

echo [INFO] Starting servers...
echo.
echo Backend will run on:  http://localhost:3001
echo Frontend will run on:  http://localhost:3000
echo.
echo ========================================
echo   Servers are starting...
echo   Check the windows that open for status
echo ========================================
echo.
echo Press any key to open servers in new windows...
pause >nul

REM Start backend in new window
start "Backend Server - Port 3001" cmd /k "cd /d %~dp0 && set PATH=%PATH%;C:\Program Files\nodejs && node server.js"

REM Wait a moment
timeout /t 2 /nobreak >nul

REM Start frontend in new window  
start "Frontend Server - Port 3000" cmd /k "cd /d %~dp0 && set PATH=%PATH%;C:\Program Files\nodejs && npm start"

echo.
echo ========================================
echo   Servers are starting in separate windows
echo.
echo   Backend:  http://localhost:3001
echo   Frontend: http://localhost:3000
echo.
echo   Wait 30-60 seconds for frontend to compile
echo   Then open http://localhost:3000 in your browser
echo ========================================
echo.
pause

