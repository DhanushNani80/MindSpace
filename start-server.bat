@echo off
echo Starting MindSpace Authentication Server...
echo.

cd /d "c:\Users\dhanu\OneDrive\Documents\mindspace[1]\mindspace\backend"

echo Installing dependencies...
call npm install express cors helmet morgan express-rate-limit dotenv jsonwebtoken bcryptjs express-validator

echo.
echo Starting server...
node simpleServer.js

pause
