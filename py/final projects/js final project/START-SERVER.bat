@echo off
REM This file starts the mock server using Python
REM Make sure you're in the project directory

echo.
echo =========================================
echo ShopHub Mock Backend Server Launcher
echo =========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Found Python! Starting server...
    echo.
    python mock-server.py
) else (
    echo ERROR: Python is not installed!
    echo.
    echo Please install Python from: https://www.python.org/downloads/
    echo.
    echo During installation, make sure to check:
    echo - "Add Python to PATH"
    echo.
    pause
    exit /b 1
)
