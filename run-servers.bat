@echo off
echo Starting Rafael Constructions Website...
echo.

REM Refresh PATH
set PATH=%PATH%;C:\Program Files\nodejs

REM Start both servers
call npm run dev

