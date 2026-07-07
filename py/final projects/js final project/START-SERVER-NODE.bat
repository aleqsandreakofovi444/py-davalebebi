@echo off
REM This file starts the mock server using Node.js
REM Make sure you're in the project directory

echo.
echo =========================================
echo ShopHub Mock Backend Server Launcher
echo =========================================
echo.

REM Check if Node is installed
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Found Node.js! Starting server...
    echo.
    node mock-server.js
) else (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    echo After installation, try running START-SERVER.py instead (Python version)
    echo.
    pause
    exit /b 1
)
