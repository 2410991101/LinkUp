# LinkUp — Contact & Relationship Manager

LinkUp is a full-stack contact manager built with React, Vite, Node.js, Express and MongoDB.

## Features

- User signup and login with JWT authentication
- Contact creation, editing, deletion, search and company filtering
- Email format validation in the browser, API routes and MongoDB schema
- Follow-up scheduling, editing, completion status and overdue tracking
- Analytics dashboard
- Export the currently filtered contacts to CSV
- Contact tags for grouping people (for example Recruiter, Client, Networking)
- Per-contact interaction timeline for calls, emails, meetings and messages
- Follow-up due dates with pending, completed and overdue tracking
- Logout confirmation and session cleanup

## Requirements

- Node.js 20.19+ or 22.12+
- MongoDB running locally or a MongoDB connection string

## Setup

1. Copy `.env.example` to `.env` in the project root.
2. Set `MONGO_URI` and replace `JWT_SECRET` with a long random value.
3. Install backend dependencies and start the API:

   ```bash
   npm install
   npm start
   ```

   If the backend package does not have a start script yet, run `node server.js`.

4. In another terminal, install and start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (normally `http://localhost:5173`).

The frontend uses the Vite development proxy for `/api` requests. Keep the backend running on port 3000 unless you also update the proxy configuration.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Express server port (default: 3000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify login tokens |

Never commit your real `.env` file or share your JWT secret.
