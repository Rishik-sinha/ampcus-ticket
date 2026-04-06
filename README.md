# AI-Powered Support Ticket Management System

Enterprise-grade full-stack IT support platform with AI-assisted categorization, sentiment-aware prioritization, strict backend workflow controls, and role-based dashboards.

## Tech Stack

- Backend: FastAPI, SQLAlchemy, PostgreSQL, JWT, RBAC
- AI/ML: Scikit-learn (TF-IDF + Logistic Regression), TextBlob, Joblib, Jupyter Notebook
- Frontend: React + Vite, Axios, Recharts
- DevOps: Docker Compose, .env configuration

## Roles

- User: register/login, create ticket, view own tickets only
- Agent: view open queue + assigned tickets, claim one ticket, update own ticket statuses
- Admin: view users, all tickets, analytics dashboard

## Strict Backend Lifecycle

- New ticket is always created as OPEN and unassigned
- Claim endpoint atomically locks one OPEN unassigned ticket to one agent
- Claimed ticket moves to IN_PROGRESS
- Only assigned agent can close ticket
- Admin cannot directly work on tickets

## Dynamic Analytics

- Tickets solved per agent
- Workload distribution
- Daily/weekly/monthly ticket trends
- Average resolution time

## Project Structure

- backend: FastAPI app
- frontend: React app
- ml: training script + notebook

## Local Run (without Docker)

1. Start PostgreSQL and create database ticket_db.
2. Backend:
   - cd backend
   - pip install -r requirements.txt
   - uvicorn app.main:app --reload
3. Frontend:
   - cd frontend
   - npm install
   - npm run dev
4. Train AI model (optional but recommended):
   - cd ml
   - python train_model.py

## Docker Run

1. Update backend/.env SECRET_KEY.
2. Run:
   - docker compose up --build
3. Open frontend at http://localhost:5173.

## Key Endpoints

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- GET /api/v1/auth/me
- POST /api/v1/tickets
- GET /api/v1/tickets
- POST /api/v1/tickets/{ticket_id}/claim
- PATCH /api/v1/tickets/{ticket_id}/status
- GET /api/v1/admin/users
- GET /api/v1/admin/analytics
- POST /api/v1/chatbot/ticket
