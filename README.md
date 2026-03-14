# University Student Portal (Full-Stack)

A CUIMS-style student dashboard built with:

- **Frontend:** React (Vite), TailwindCSS, React Router, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth

## Project Structure

```
root/
  frontend/
  backend/
```

## Prerequisites

- Node.js + npm
- MongoDB running locally or a MongoDB Atlas URI

## Backend Setup (Express + MongoDB)

```bash
cd backend
cp .env.example .env
npm install
```

If you **don’t have MongoDB installed**, set `USE_INMEMORY_DB=true` in `backend/.env` to run with an in-memory MongoDB instance.

Seed dummy data (creates a demo student, courses, announcements):

```bash
npm run seed
```

Run the server:

```bash
npm run dev
```

Backend runs on `http://localhost:5001` (default).

## Frontend Setup (Vite + Tailwind)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` (default).

## Demo Login

After seeding:

- **identifier:** `student@example.com` (or `23BCS11130`)
- **password:** `Password123!`
