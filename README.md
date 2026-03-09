# UpGrade - Premium LMS

UpGrade is a premium SaaS Learning Management System built with React, Node.js, and MySQL.

## Features
- Glassmorphic Design
- User Authentication (JWT)
- Course Management
- Progress Tracking
- AI Assistant Widget

## Deployment

### Frontend (Vercel)
The frontend is built with React and Vite. 

### Backend
The backend is an Express server. It requires a MySQL database.

## Setup
### Backend
1. `cd backend`
2. `npm install`
3. Configure `.env` with `DATABASE_URL`, `JWT_SECRET`, `REFRESH_TOKEN_SECRET`.
4. Run `node init-db.js` to initialize the database.
5. Run `node server.js`.

### Frontend
1. `cd frontend`
2. `npm install`
3. Run `npm run dev`.
