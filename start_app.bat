@echo off
echo Starting AirNote...

start "AirNote Server" cmd /k "cd server && npm start"
start "AirNote Client" cmd /k "cd client && npm run dev"

echo AirNote is running!
echo Server: http://localhost:5000
echo Client: http://localhost:5173
pause
