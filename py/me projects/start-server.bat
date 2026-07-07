@echo off
REM Georgian Driving License Test - Local Server (Windows)
REM This script starts a local HTTP server

echo Starting Georgian Driving License Test Server...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using Python HTTP Server...
    echo.
    echo Open your browser at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo Python not found. Trying Node.js...
    node --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo Using Node.js HTTP Server...
        echo Install http-server globally first:
        echo npm install -g http-server
        echo.
        http-server -p 8000 -o
    ) else (
        echo Neither Python nor Node.js found!
        echo.
        echo Please install one of the following:
        echo 1. Python: https://www.python.org/downloads/
        echo 2. Node.js: https://nodejs.org/
        echo.
        echo Or open index.html directly in your browser.
        pause
    )
)
