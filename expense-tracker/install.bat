@echo off
REM ExpenseTrack Pro - Installation Script (Windows)
REM This script automates the setup process on Windows

echo.
echo ========================================
echo ExpenseTrack Pro - Installation Script
echo ========================================
echo.

REM Check Node.js
echo Checking Node.js...
node -v >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed.
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo Node.js %NODE_VERSION% found
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if errorlevel 1 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully
echo.

REM Create .env.local
echo Setting up environment variables...
if not exist ".env.local" (
    copy ".env.local.example" ".env.local"
    echo Created .env.local from template
    echo Please update .env.local with your Supabase credentials
) else (
    echo .env.local already exists
)

echo.
echo Installation complete!
echo.
echo Next steps:
echo 1. Update .env.local with your Supabase credentials
echo 2. Run 'npm run dev' to start development server
echo 3. Visit http://localhost:3000
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
pause
