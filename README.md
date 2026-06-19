# SAAYAM Backend API

Express + MongoDB REST API for the SAAYAM frontend.

## Quick start

```bash
cd backend
npm install
cp .env.example .env
# Ensure MongoDB is running locally
npm run seed
npm run dev
```

API: `http://localhost:5000/api/v1`  
Health: `http://localhost:5000/health`

**Admin login:** `info@saayam.design` / `saayam2026`

## Frontend connection

In the project root, copy `.env.example` to `.env`:

```
VITE_API_URL=http://localhost:5000/api/v1
```

Then run the frontend: `npm run dev`
