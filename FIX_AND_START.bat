@echo off
title Installing Dependencies and Starting Servers
color 0B
echo.
echo ========================================
echo   Fixing Dependencies and Starting Servers
echo ========================================
echo.

REM Add Node.js to PATH
set PATH=%PATH%;C:\Program Files\nodejs

REM Navigate to project directory
cd /d "%~dp0"

echo [STEP 1/3] Installing all dependencies...
echo This may take 2-5 minutes. Please wait...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed!
    echo Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Dependencies installed!
echo.
echo [STEP 2/3] Starting Backend Server...
start "Backend - Port 3001" cmd /k "cd /d %~dp0 && set PATH=%PATH%;C:\Program Files\nodejs && node server.js"

timeout /t 3 /nobreak >nul

echo [STEP 3/3] Starting Frontend Server...
echo This will take 30-60 seconds to compile...
start "Frontend - Port 3000" cmd /k "cd /d %~dp0 && set PATH=%PATH%;C:\Program Files\nodejs && npm start"

echo.
echo ========================================
echo   Servers are starting!
echo.
echo   Backend:  http://localhost:3001
echo   Frontend: http://localhost:3000
echo.
echo   Wait for "Compiled successfully!" message
echo   Then open http://localhost:3000 in browser
echo ========================================
echo.
pause

