#!/bin/bash
# Georgian Driving License Test - Local Server (macOS/Linux)
# This script starts a local HTTP server

echo "Starting Georgian Driving License Test Server..."
echo ""

# Check if Python 3 is installed
if command -v python3 &> /dev/null; then
    echo "Using Python 3 HTTP Server..."
    echo ""
    echo "Open your browser at: http://localhost:8000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
# Check if Python 2 is installed
elif command -v python &> /dev/null; then
    echo "Using Python 2 HTTP Server..."
    echo ""
    echo "Open your browser at: http://localhost:8000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
# Check if Node.js is installed
elif command -v node &> /dev/null; then
    echo "Using Node.js HTTP Server..."
    echo ""
    if ! command -v http-server &> /dev/null; then
        echo "Installing http-server..."
        npm install -g http-server
    fi
    echo ""
    echo "Open your browser at: http://localhost:8080"
    echo "Press Ctrl+C to stop the server"
    echo ""
    http-server -p 8080 -o
else
    echo "Neither Python nor Node.js found!"
    echo ""
    echo "Please install one of the following:"
    echo "1. Python: https://www.python.org/downloads/"
    echo "2. Node.js: https://nodejs.org/"
    echo ""
    echo "Or open index.html directly in your browser."
fi
