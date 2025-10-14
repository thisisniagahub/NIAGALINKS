@echo off
echo ===============================================
echo    STARTING NIAGALINKS SERVER FOR REAL
echo ===============================================
echo.
cd /d G:\NIAGALINKS
echo Current directory: %cd%
echo.
echo Starting server...
echo.
call npm run dev
pause
