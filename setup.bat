@echo off
echo ========================================
echo   TurfMaster Setup Script
echo ========================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK
echo.

echo [2/4] Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies: OK
echo.

echo [3/4] Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies: OK
echo.

echo [4/4] Setting up database...
echo.
echo NOTE: Make sure MongoDB is installed and running!
echo.
echo Do you want to seed the database with sample data? (Y/N)
set /p seed="Enter your choice: "
if /i "%seed%"=="Y" (
    call npm run seed
    if errorlevel 1 (
        echo WARNING: Database seeding failed. You can seed it later with: npm run seed
    ) else (
        echo Database seeded successfully!
    )
)
cd ..
echo.

echo ========================================
echo   Setup Complete! 
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Start backend:
echo    cd backend
echo    npm run dev
echo.
echo 2. Start frontend (in a new terminal):
echo    npm run dev
echo.
echo Then open: http://localhost:5173
echo.
echo For detailed instructions, see QUICKSTART.md
echo ========================================
pause
