# Project-Dashboard

# Project-Dashboard

# Task Management Dashboard (Full Stack)

A full-stack task management system with authentication, role-based access control, and real-time updates.

---

# Features

*  JWT Authentication (Login/Register)
*  Role-Based Access Control (ADMIN / PM / DEVELOPER)
*  Task CRUD operations
*  Real-time updates using Socket.io
*  Modern UI (React + Tailwind / MUI)
*  PostgreSQL with Prisma ORM

---

#  Tech Stack

### Frontend

* React (Vite + TypeScript)
* Redux Toolkit
* Tailwind CSS / MUI

### Backend

* Node.js + Express.js
* Prisma ORM

### Database

* PostgreSQL

### Realtime

* Socket.io


##  Setup Backend

```bash
cd server
npm install
```

Create `.env` file:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/dashboard"
JWT_SECRET="secret"
```

---

## Database

Create DB:

```sql
CREATE DATABASE dashboard;
```

Run Prisma:

```bash
npx prisma generate
npx prisma db push
```

---

## Backend

```bash
npm run dev
```

---

## Frontend

```bash
cd client
npm install
npm run dev
```


---

# Database Schema

## User

* id (UUID)
* name
* email (unique)
* password (hashed)
* role (ADMIN | PM | DEVELOPER)

## Task

* id (UUID)
* title
* status (TODO | DONE)
* assignedTo (User ID)

---

##  Relationship

* One User → Many Tasks


---

##  WebSocket -> Socket.io

* Easy integration with Express
* Supports real-time updates
* Auto-reconnect support

---

##  No Job Queue

* Application is lightweight
* No heavy async processing required

Future:

* Add BullMQ + Redis

---

##  Token Storage → LocalStorage

* Simple to implement
* Works well for small projects

**Limitation:**

* Vulnerable to XSS

Future:

* HTTP-only cookies

---

##  Role-Based Access Control

* `authMiddleware` → verifies JWT
* `roleMiddleware` → checks permissions

---

#  Known Limitations

*  No refresh tokens
*  No pagination
*  No advanced validation (Joi/Zod)
*  JWT stored in localStorage (security risk)
*  No deployment setup

---

#  Future Improvements

*  Secure authentication (cookies)
*  Dashboard analytics
*  Notifications
*  Project grouping
*  Deployment (AWS / Vercel / Render)

---

#  API Endpoints

## Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

## Tasks

* GET `/api/tasks`
* POST `/api/tasks`
* PATCH `/api/tasks/:id`
* DELETE `/api/tasks/:id`

---

#  Author

**Sunil Kumar Bal**

* GitHub: https://github.com/Itssunil01

