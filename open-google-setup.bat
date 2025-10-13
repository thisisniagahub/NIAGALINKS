@echo off
echo ==================================================
echo    Opening Google OAuth Setup Pages
echo ==================================================
echo.

echo Opening Google Cloud Console...
start https://console.cloud.google.com/

timeout /t 3 >nul

echo Opening setup instructions...
start notepad GOOGLE_AUTH_FIX.md

echo.
echo ==================================================
echo    Follow the instructions in GOOGLE_AUTH_FIX.md
echo ==================================================
echo.
echo After setup, update your .env file with:
echo - GOOGLE_CLIENT_ID
echo - GOOGLE_CLIENT_SECRET
echo.
pause
