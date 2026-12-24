# Campus Event Registration System

Full-stack MERN-style practical project built with React, Vite, Node.js, Express, MongoDB, and Mongoose.

## Project Structure

- `frontend/` – React user interface
- `backend/` – Express REST API

## Setup

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Set `MONGO_URI` in `backend/.env` to a MongoDB connection string. The database name is `CampusEventDB`.

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` (for example, `http://localhost:5000/api`).

## API Endpoints

- `POST /api/events`
- `GET /api/events`
- `DELETE /api/events/:id`
- `POST /api/registrations`
- `GET /api/registrations`

## Student

Aryan Choudhary — Roll No. 2500320100307
