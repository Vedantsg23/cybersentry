@echo off
echo Starting CyberSentry AI...

echo Starting FastAPI Backend...
start cmd /k "cd backend && python -m uvicorn app.main:app --reload --port 8000"

echo Starting Next.js Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both services started.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
pause
