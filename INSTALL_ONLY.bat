@echo off
title Installing Dependencies
color 0E
echo.
echo ========================================
echo   Installing Project Dependencies
echo ========================================
echo.
echo This will install all required packages.
echo This may take 2-5 minutes. Please wait...
echo.

REM Add Node.js to PATH
set PATH=%PATH%;C:\Program Files\nodejs

REM Navigate to project directory
cd /d "%~dp0"

call npm install

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   [SUCCESS] Dependencies installed!
    echo ========================================
    echo.
    echo You can now run START_SERVERS.bat
    echo or run: npm run dev
    echo.
) else (
    echo.
    echo ========================================
    echo   [ERROR] Installation failed!
    echo ========================================
    echo.
    echo Please check the error messages above.
    echo.
)

pause

