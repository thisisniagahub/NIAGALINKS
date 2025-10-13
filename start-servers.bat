@echo off
title LibreLinks Server Startup

echo ==================================================
echo    Starting LibreLinks/NiagaLinks Servers
echo ==================================================

echo.
echo [1/3] Syncing database schema...
call npm run db:push

echo.
echo [2/3] Starting Next.js development server...
echo ==================================================
echo Server will be available at:
echo -^> http://localhost:3000
echo.
echo Optional: Run 'npm run db:studio' in another terminal for Prisma Studio
echo ==================================================
echo.

call npm run dev
