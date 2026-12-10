# Stagi

Stagi is a web app that helps students find internship opportunities and manage
their applications. Its directory focuses on companies in Tunisia.

## Features

- Browse companies and filter by name, industry, and city
- Save favorite companies in the browser
- Register and sign in as a student
- Manage a student profile and track application statuses
- Submit applications and review them from the company dashboard
- Browse the REST API through FastAPI's interactive documentation

Company accounts are currently approval-only. The initial company directory is
provided as seed data and should be verified before being used as an official
listing.

## Tech stack

- **Frontend:** React, Vite, React Router, Lucide
- **Backend:** Python, FastAPI, SQLAlchemy, JWT
- **Database:** SQLite for local development; PostgreSQL can be configured

## Project layout

```text
backend/       FastAPI app, database models, seed data, and requirements
pfe-connect/   React/Vite frontend
```

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- Windows CPython 3.12+

## Setup

### 1. Configure the backend

Open PowerShell in the repository root:

```powershell
cd .\backend
Copy-Item .env.example .env
```

Edit the generated `.env` file and replace the `SECRET_KEY` placeholder with a
random value. Generate one with:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Create the environment and install the backend packages:

```powershell
$python = "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe"
& $python -m venv .venv-stagi
.\.venv-stagi\Scripts\python.exe -m pip install -r requirements.txt
```

### 2. Configure the frontend

In another PowerShell window, from the repository root:

```powershell
cd .\pfe-connect
npm ci
```

## Run locally

Run the backend and frontend commands in separate PowerShell windows. Start
each command from the repository root.

```powershell
cd .\backend
$env:DATABASE_URL = "sqlite:///./stagi.db"
.\.venv-stagi\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8001
```

```powershell
cd .\pfe-connect
npm run dev -- --host 127.0.0.1
```

Then open:

- Web app: <http://127.0.0.1:5173>
- API: <http://127.0.0.1:8001>
- API docs: <http://127.0.0.1:8001/docs>

The backend creates the SQLite tables and seeds the company directory on first
startup. The database is stored in `backend/stagi.db` and is ignored by Git.
To use PostgreSQL instead, set `DATABASE_URL` to a
`postgresql+psycopg://` connection string before starting the API.

## Checks

From `pfe-connect/`:

```powershell
npm run build
npm run lint
```
