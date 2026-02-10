# Primetrade.ai - Full-Stack Assignment

This repo contains a full-stack demo app with authentication, a dashboard, and CRUD for tasks.

## Structure
- frontend: React (Vite) + Tailwind CSS
- backend: Node.js + Express + MongoDB
- docs: Postman collection

## Quick Start

### 1) Backend

Create a .env file in backend/ based on backend/.env.example.

Install and run:

```
cd backend
npm install
npm run dev
```

### 2) Frontend

Create a .env file in frontend/ with:

```
VITE_API_URL=http://localhost:4000/api
```

Install and run:

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## API Docs
Import the Postman collection from docs/postman_collection.json.

## Scaling Notes
- Split backend into service and repository layers, add request-level tracing, and adopt structured logging.
- Introduce refresh tokens with rotation and session storage (Redis) for large-scale auth.
- Use an API gateway and enforce rate limits and WAF rules.
- Add caching for user profile and task lists with ETags.
- On the frontend, adopt feature-based modules, data fetching via React Query, and edge caching for static assets.

## Security Notes
- Passwords are hashed with bcrypt.
- JWT is stored in an HTTP-only cookie.
- Protected routes on the frontend require an authenticated profile.
