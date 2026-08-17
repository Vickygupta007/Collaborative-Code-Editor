@echo off

echo Stopping old Node processes...
taskkill /F /IM node.exe >nul 2>&1

echo Starting Redis...
docker start redis-cache

timeout /t 3 >nul

echo Starting Project...
start cmd /k "npm run dev"

timeout /t 5 >nul

start http://localhost:5173

echo.
echo Project Started Successfully
pause