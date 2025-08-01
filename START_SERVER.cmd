@echo off
title MindSpace Authentication Server
color 0A

echo.
echo ========================================
echo   MindSpace Authentication Server
echo ========================================
echo.

cd /d "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\backend"

echo Starting server...
echo.

node minimal-server.js

echo.
echo Server stopped. Press any key to exit...
pause > nul
