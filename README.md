# Exercise Tracker

REST API for tracking users and their exercises, built with Express and SQLite (`better-sqlite3`).
Based on the freeCodeCamp [Exercise Tracker](https://www.freecodecamp.org/learn/apis-and-microservices/apis-and-microservices-projects/exercise-tracker) project.

## Running

```bash
npm install   # also installs exercise-tracker/ dependencies
npm start     # http://localhost:3000 (override with PORT, see sample.env)
```

The SQLite database is created automatically at `exercise-tracker/data/database.sqlite`.

## API

| Method | Path | Body / query |
| --- | --- | --- |
| `POST` | `/api/users` | `username` |
| `GET` | `/api/users` | |
| `POST` | `/api/users/:_id/exercises` | `description`, `duration` (positive integer, minutes), `date` (optional, `yyyy-mm-dd`, defaults to today) |
| `GET` | `/api/users/:_id/logs` | `from`, `to` (optional, `yyyy-mm-dd`, inclusive), `limit` (optional, positive integer) |

Logs are sorted by date. `count` is the number of exercises matching `from`/`to`, before `limit` is applied.
Errors are returned as `{ "error": "..." }` with a 400 or 404 status.
