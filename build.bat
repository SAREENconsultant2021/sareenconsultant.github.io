@echo off
echo ================================
echo Sareen Consultant App Builder
echo ================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    echo After installation, restart this script.
    pause
    exit /b 1
)

echo Node.js found! Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.
echo Choose an option:
echo 1. Run in development mode
echo 2. Build Windows EXE
echo 3. Exit
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo Starting development server...
    npm start
) else if "%choice%"=="2" (
    echo Building Windows EXE...
    echo This may take a few minutes...
    npm run dist
    echo.
    echo Build complete! Check the 'dist' folder for your EXE file.
    pause
) else if "%choice%"=="3" (
    echo Goodbye!
) else (
    echo Invalid choice!
    pause
)
