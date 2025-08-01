@echo off
title MindSpace Database Authentication Server
color 0A

echo.
echo ========================================
echo   MindSpace Database Authentication
echo ========================================
echo.

cd /d "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\backend"

echo Installing dependencies...
echo.
call npm install express mongoose cors helmet morgan express-rate-limit dotenv jsonwebtoken bcryptjs express-validator

echo.
echo Starting database server...
echo.

node server.js

echo.
echo Server stopped. Press any key to exit...
pause > nul
