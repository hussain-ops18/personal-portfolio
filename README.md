# Full-Stack Personal Portfolio (MERN)

A modern, responsive full-stack personal portfolio website built with **React.js (Vite)**, **Tailwind CSS**, **Framer Motion**, **Node.js / Express.js**, and **MongoDB**.

## Features
- **Hybrid Bento Hero + 3D Tilt Cards:** Responsive dark-mode-first UI with Dark/Light theme toggle, Midnight Slate & Electric Indigo/Cyan palette, and smooth 3D pointer-tilt + scroll animations.
- **Dynamic Portfolio Data (MongoDB):** Projects and Skills stored in MongoDB and served via a REST API.
- **Project Filtering & Detail Modal:** Category filters (`All`, `Full-Stack`, `Frontend`, `Backend`) and an interactive project detail modal with Live Demo & GitHub links.
- **Contact Form:** Validated contact form saving visitor inquiries directly to MongoDB.
- **Protected Admin Dashboard (`/admin`):** Single-owner JWT login to create/edit/delete Projects & Skills and manage Contact Inbox messages.

## Project Structure
```text
personal-portfolio/
├── client/    # React + Vite + Tailwind frontend (Vercel)
└── server/    # Node.js + Express + Mongoose REST API (Render)
```

## Quick Start (Local Development)

### 1. Backend Setup (`server/`)
```bash
cd server
npm install
cp .env.example .env   # Fill in MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed           # Optional: populate sample projects and skills
npm run dev            # Runs on http://localhost:5000
```

### 2. Frontend Setup (`client/`)
```bash
cd client
npm install
cp .env.example .env   # Set VITE_API_URL=http://localhost:5000/api
npm run dev            # Runs on http://localhost:5173
```

### 3. Adding Your Personal Photos & Details
1. Place your photos inside `client/public/images/` (e.g. `hero-portrait.jpg` and `about-photo.jpg`).
2. Update `client/src/config/profile.js` with your name, bio, photo paths, timeline, and social links.
3. Place your PDF resume at `client/public/resume.pdf`.

## API Endpoints
- `GET /api/health` — Server & DB health check
- `POST /api/auth/login` — Admin login (returns JWT)
- `GET /api/auth/verify` — Verify admin token
- `GET /api/projects` — List projects (`?category=&featured=`)
- `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id` — Admin project CRUD
- `GET /api/skills` — List skills
- `POST /api/skills`, `PUT /api/skills/:id`, `DELETE /api/skills/:id` — Admin skill CRUD
- `POST /api/contact` — Submit contact message
- `GET /api/contact`, `PATCH /api/contact/:id/read`, `DELETE /api/contact/:id` — Admin inbox

## Deployment (Vercel + Render + MongoDB Atlas)
1. **MongoDB Atlas:** Create a free M0 cluster, copy connection string into `MONGO_URI`, and allow network access for Render.
2. **Render (Backend):** Root directory `server`, build `npm install`, start `npm start`. Add `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CORS_ORIGIN` (your Vercel URL).
3. **Vercel (Frontend):** Root directory `client`, framework `Vite`. Add `VITE_API_URL=https://<your-render-app>.onrender.com/api`.
