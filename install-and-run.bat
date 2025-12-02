@echo off
echo ========================================
echo  Rafael Constructions - Nordzypern.de
echo  Installing Dependencies and Starting Servers
echo ========================================
echo.

REM Refresh PATH
call refreshenv >nul 2>&1
set PATH=%PATH%;C:\Program Files\nodejs

REM Check if Node.js is available
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found in PATH
    echo Please restart your terminal after installing Node.js
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if dependencies are installed
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
    echo.
) else (
    echo Dependencies already installed.
    echo.
)

echo Starting servers...
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop the servers
echo.

call npm run dev

