# IssuePilot – Bug Tracking and Management System

A MERN bug tracker built for the Frigga Cloud MERN Stack Developer Internship Assessment.

## Features
- Dashboard with totals by status and priority, and recent bugs
- Report, edit and delete bugs
- Search by title, description or reporter; filter by status, priority and category
- Loading and error states; responsive layout for mobile, tablet and desktop

## Tech stack
React, Vite, React Router, CSS · Node.js, Express · MongoDB, Mongoose · Postman

## Prerequisites
- Node.js 20.19+ or 22.12+
- MongoDB: a local server or a MongoDB Atlas cluster

## MongoDB setup
**Local (Windows):** install MongoDB Community Server with "Install as a Service" selected.
If it is stopped, run `net start MongoDB` in an Administrator terminal.

**Atlas:** create a free cluster, add a database user, allow your IP address, and put the
connection string in `server/.env` as `MONGODB_URI` (include `/issuepilot` before any `?`).

## Run
Backend:

    cd server
    npm install
    copy .env.example .env     # macOS/Linux: cp .env.example .env  (skip if .env exists)
    npm run seed               # sample data; DELETES all existing bugs first
    npm run dev                # http://localhost:5000

Frontend, in a second terminal:

    cd client
    npm install
    npm run dev                # http://localhost:5173

The Vite dev server forwards `/api` requests to port 5000. If you change the backend port,
update `client/vite.config.js`. For a separately hosted build, set `VITE_API_URL`.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/bugs` | List; query: `search`, `status`, `priority`, `category` |
| GET | `/api/bugs/stats` | Counts by status and priority |
| GET | `/api/bugs/:id` | One bug |
| POST | `/api/bugs` | Create |
| PUT | `/api/bugs/:id` | Update |
| DELETE | `/api/bugs/:id` | Delete |

| Field | Values |
|---|---|
| title | 3–120 characters, required |
| description | at least 10 characters, required |
| category | UI/UX, Backend, Frontend, Database, Authentication, Performance, Validation, Other |
| priority | Low, Medium (default), High, Critical |
| status | Open (default), In Progress, Resolved |
| reporter | text, defaults to Anonymous |
| createdAt, updatedAt | set automatically |

## Postman
Import `postman/IssuePilot.postman_collection.json` and run the collection in order.
"Create bug" saves the new ID for the requests that follow.

## Troubleshooting
- `ECONNREFUSED ...27017`: MongoDB is not running, or `MONGODB_URI` is wrong.
- `EADDRINUSE ...5000`: another server is still running. On Windows:
  `netstat -ano | findstr :5000`, then `taskkill /PID <number> /F`.

## Limitations
There is no authentication: anyone who can reach the app can edit or delete bugs.
