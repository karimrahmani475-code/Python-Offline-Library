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
| POST | `/api/students/{id}/progress/sync` | Synchronize lessons completed while offline |
| GET | `/api/students/{id}/quiz-history` | Read quiz history |
| GET | `/api/students/{id}/settings` | Read settings |
| PUT | `/api/students/{id}/settings` | Save settings |

## Important architecture notes

- The server binds to **127.0.0.1** so it is available only on the local computer by default.
- No passwords, phone numbers, addresses or other unnecessary sensitive details are collected.
- This is a local learning application, not a public multi-user authentication service.
- The browser interface uses the API for profile records, quiz attempts, settings and progress when the local backend is available.
- Progress completed while offline is synchronized after a profile is registered or the backend reconnects. The sync endpoint records completion without inventing a quiz score.
- Local settings are preserved and sent to SQLite when a local profile is connected; a missing local settings record is loaded from SQLite.
- GitHub Pages cannot run this Python backend. Pages can display the static frontend, while this local backend runs on the user's computer.


## Run automated tests

From the repository root, with the virtual environment activated:

```powershell
python -m unittest discover -s backend/tests -t . -v
```

The tests use Python's built-in `unittest` module and a temporary SQLite database. They do not modify the real local database and do not require pytest. Current tests call API functions directly; HTTP-level integration tests will be added in a later step.
