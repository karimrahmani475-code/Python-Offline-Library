# Backend — Python Offline Library

This folder contains the local backend built with **Python, FastAPI and SQLite**.

## What it stores

- Student profiles, locally stored profile photos, and automatically assigned student IDs (starting at 101).
- Lesson quiz attempts and best scores.
- Lesson completion status (a quiz score of at least 70/100 is required).
- Student reading and appearance settings.

The database is created automatically at `backend/data/library.db` the first time the server starts. It is local to this computer and is not uploaded to GitHub. Profile photos are stored in this local SQLite database when saved through the local server.

## Run on Windows

1. Install Python 3.11 or newer.
2. Double-click `start_backend.bat` in the repository's main folder.
3. On the first run, the script creates a virtual environment and installs FastAPI and Uvicorn. This first installation needs an internet connection.
4. Open **http://127.0.0.1:8000** in your browser.
5. API documentation is available at **http://127.0.0.1:8000/docs**.

After dependencies are installed, the application and SQLite database work locally without an internet connection.

## Main API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| POST | `/api/students` | Register a student and assign the next ID |
| GET | `/api/students/{id}` | Read a student profile |
| PUT | `/api/students/{id}` | Update a student profile |
| POST | `/api/students/{id}/quiz` | Save a quiz attempt and update progress |
| GET | `/api/students/{id}/progress` | Read lesson progress |
| GET | `/api/students/{id}/quiz-history` | Read quiz history |
| GET | `/api/students/{id}/settings` | Read settings |
| PUT | `/api/students/{id}/settings` | Save settings |

## Important architecture notes

- The server binds to **127.0.0.1** so it is available only on the local computer by default.
- No passwords, phone numbers, addresses or other unnecessary sensitive details are collected.
- This is a local learning application, not a public multi-user authentication service.
- The current browser interface still has its existing localStorage behavior. The API is now available; connecting the profile, quiz, progress and settings screens to these endpoints is the next integration step.
- GitHub Pages cannot run this Python backend. Pages can display the static frontend, while this local backend runs on the user's computer.
