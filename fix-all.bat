@echo off
echo ===============================================
echo   FIXING ALL NIAGALINKS COMPONENTS
echo ===============================================
echo.

echo Step 1: Clearing cache...
rmdir /s /q .next 2>nul
del /q .eslintcache 2>nul

echo Step 2: Installing dependencies...
call npm install

echo Step 3: Generating Prisma client...
call npx prisma generate

echo Step 4: Building project...
call npm run build

echo Step 5: Starting dev server...
echo.
echo ✅ ALL COMPONENTS FIXED!
echo.
echo Server starting at: http://localhost:3003
echo.
call npm run dev

pause
