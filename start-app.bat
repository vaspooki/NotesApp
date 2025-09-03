@echo off
echo Starting Notes App...
echo.

echo Starting Spring Boot Backend...
start "Backend" cmd /k "cd backend && mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting React Frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo Notes App is starting up!
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo H2 Console: http://localhost:8080/h2-console
echo.
echo Press any key to close this window...
pause > nul
