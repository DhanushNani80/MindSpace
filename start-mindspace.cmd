@echo off
title MindSpace - Full Stack Application
color 0A

echo.
echo ========================================
echo      MindSpace Authentication System
echo ========================================
echo.

echo Starting Backend Server...
cd /d "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\backend"
start "MindSpace Backend" cmd /k "node server.js"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo Starting Frontend React App...
cd /d "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\frontend"
start "MindSpace Frontend" cmd /k "npm start"

echo.
echo ========================================
echo   MindSpace is starting up!
echo ========================================
echo.
echo Backend Server: http://localhost:5000
echo Frontend App:   http://localhost:3000
echo.
echo Both servers are starting in separate windows.
echo Close this window when both servers are running.
echo.
pause
