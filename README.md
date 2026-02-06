# Misoo Commerce (MERN)

Production-ready e-commerce web application using MongoDB, Express, React, and Node.

## Features
- React single-page app with mobile-first responsive layout
- Express REST API with JWT auth + refresh tokens
- Role-based authorization (customer/admin)
- Stripe test mode payments
- Product catalog with search, filters, and categories
- Cart persisted per user and checkout flow
- Orders management + admin analytics
- Image uploads with Multer (local storage)
- Input validation, rate limiting, and CORS
- Jest + Supertest tests
- GitHub Actions CI (lint + tests)
- Dockerfile and docker-compose for dev

## Project structure
```
client/   # React frontend (Vite)
server/   # Express/MongoDB backend
```

## Local development

### 1) Install dependencies
```
cd server
npm install
cd ../client
npm install
```

### 2) Configure environment variables
Copy `.env.example` to `.env` and update values.

### 3) Start MongoDB
Use Docker:
```
docker compose up mongo
```

### 4) Run backend
```
cd server
npm run dev
```

### 5) Run frontend
```
cd client
npm run dev
```

Open `http://localhost:5173`.

## Seed data
Create admin user and sample products:
```
cd server
npm run seed
```
Admin login: `admin@example.com` / `Admin123!`

## Tests
```
cd server
npm test
```

## API overview
Base URL: `/api`

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `GET /products`
- `GET /products/:id`
- `POST /products` (admin, multipart/form-data)
- `PUT /products/:id` (admin)
- `DELETE /products/:id` (admin)
- `POST /cart`
- `GET /cart`
- `POST /orders`
- `GET /orders` (admin)
- `GET /orders/:id`
- `PUT /orders/:id/status` (admin)

## Docker (dev)
```
docker compose up --build
```

## Deployment steps (overview)

### Backend (Heroku)
1. Create a new Heroku app.
2. Set config vars from `.env` (MongoDB Atlas URI, JWT secrets, Stripe secret key).
3. Provision MongoDB Atlas cluster.
4. Deploy via GitHub or `git push heroku main`.
5. Ensure `CORS_ORIGIN` matches your frontend URL.

### Frontend (Vercel)
1. Import the `client` directory as a Vercel project.
2. Set environment variables: `VITE_API_URL`, `VITE_STRIPE_PUBLISHABLE_KEY`.
3. Deploy and update backend CORS settings.

## Manual setup reminders
- Configure MongoDB Atlas URI
- Create Stripe test keys and webhook secret
- Replace local uploads with S3 or another storage provider (see Multer TODO)
