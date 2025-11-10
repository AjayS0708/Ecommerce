🛍️ E-Commerce Full-Stack Application

A complete full-stack e-commerce web app built with Next.js (React, App Router, TypeScript), Node.js (Express), and MongoDB Atlas. Users can browse products, view details, manage a cart, authenticate, and place orders. Admin routes (optional) support product/order management.

🚀 Features
Frontend

✅ Responsive UI with Tailwind CSS

✅ Auth (Login/Register), protected routes

✅ Product browsing with search, filters, sorting, pagination

✅ Cart add/update/remove with persistent state

✅ Checkout & order placement

✅ Product detail pages with related products

Backend

✅ RESTful API (Express)

✅ JWT auth (access token) + optional refresh cookie

✅ MongoDB Atlas via Mongoose

✅ Product filtering/sorting/pagination

✅ Order management

✅ Secure password hashing (bcryptjs)

✅ Input validation (zod or express-validator)

✅ Centralized error handling & CORS

🛠️ Tech Stack

Frontend: Next.js 15 (App Router) · TypeScript · Tailwind CSS · Axios · React Hook Form · Zod · Context API
Backend: Node.js · Express · MongoDB Atlas · Mongoose · JWT · bcryptjs · express-validator (or zod)

📋 Prerequisites

Node.js v18+

npm or yarn

MongoDB Atlas account (free tier)

Git

🔧 Installation & Setup
1) Clone
git clone <repository-url>
cd E-Commerce-App

2) Backend Setup
cd backend
npm install


Create backend/.env:

PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000


Seed sample products (optional):

npm run seed


Start backend:

npm run dev


Backend runs at http://localhost:5000

3) Frontend Setup

From repo root:

npm install


Create .env.local (root or / with Next.js):

NEXT_PUBLIC_API_URL=http://localhost:5000/api


Start frontend:

npm run dev


Frontend runs at http://localhost:3000

If you use a different port, update CORS_ORIGIN and NEXT_PUBLIC_API_URL.

📁 Project Structure
E-Commerce-App/
├─ backend/                      # Express API
│  ├─ src/
│  │  ├─ models/                 # Mongoose models
│  │  │  ├─ User.ts
│  │  │  ├─ Product.ts
│  │  │  └─ Order.ts
│  │  ├─ routes/                 # API routes
│  │  │  ├─ auth.routes.ts
│  │  │  ├─ products.routes.ts
│  │  │  └─ orders.routes.ts
│  │  ├─ controllers/
│  │  ├─ middleware/             # auth, errors, validator
│  │  ├─ utils/                  # token, pagination, filters
│  │  ├─ config/                 # db connection
│  │  └─ scripts/                # seeders
│  ├─ server.ts
│  └─ package.json
├─ src/                          # Next.js app (frontend)
│  ├─ app/                       # App Router
│  │  ├─ (auth)/
│  │  │  ├─ login/page.tsx
│  │  │  └─ register/page.tsx
│  │  ├─ products/
│  │  │  ├─ page.tsx             # list
│  │  │  └─ [id]/page.tsx        # detail
│  │  ├─ cart/page.tsx
│  │  ├─ checkout/page.tsx
│  │  └─ page.tsx                # home
│  ├─ components/
│  │  ├─ common/
│  │  ├─ products/
│  │  └─ ui/
│  ├─ hooks/
│  │  ├─ use-auth.ts
│  │  └─ use-cart.ts
│  ├─ lib/
│  │  ├─ api.ts                  # Axios instance
│  │  └─ types.ts                # TS types
│  └─ styles/
├─ docs/
│  └─ ARCHITECTURE.md
└─ README.md

🎯 Usage

Run backend

cd backend
npm run dev


Run frontend

npm run dev


Open

Frontend: http://localhost:3000

Backend API: http://localhost:5000/api

🔗 API Endpoints (Summary)

Auth

POST /api/auth/register — Register

POST /api/auth/login — Login (returns access token; optionally sets refresh cookie)

GET /api/auth/me — Current user (protected)

Products

GET /api/products — List products
Query: q, category, brand, minPrice, maxPrice, minRating, sort, page, limit

GET /api/products/:id — Product by ID

Orders (protected)

POST /api/orders — Create order

GET /api/orders — List user orders

GET /api/orders/:id — Order by ID

🔐 Authentication (Recommended)

Passwords hashed with bcryptjs

Access token (JWT) stored in memory on the client

(Optional) Refresh token delivered via httpOnly cookie; refresh endpoint rotates access tokens

Protected routes require Authorization: Bearer <token>

Your draft mentioned localStorage. For better security, prefer in-memory access tokens + httpOnly refresh cookie.

🛒 Shopping Flow

Browse and filter products

View details & related products

Add to cart, update/remove items

Checkout (auth required)

Submit order → stored in MongoDB

📱 Responsive Design

Optimized for desktop, tablet, and mobile via Tailwind CSS.

🚀 Deployment
Frontend (Vercel / Netlify)

Connect GitHub repo

Env: NEXT_PUBLIC_API_URL=<your-backend-url>/api

Build: npm run build

Start (Netlify adapter if used) or Vercel default

Backend (Render / Railway)

Connect GitHub repo

Env:

PORT

MONGODB_URI

JWT_SECRET

JWT_EXPIRE

NODE_ENV=production

CORS_ORIGIN=<your-frontend-origin>

Start: node dist/server.js (with ts-node or compiled)

Database (MongoDB Atlas)

Create cluster, DB user, IP allowlist

Use connection string in MONGODB_URI

📚 Documentation

docs/ARCHITECTURE.md — System architecture & diagrams

Backend README section — API usage & examples

🧪 Testing (Manual)

Auth: Register/Login, validate JWT flow

Products: Search, filter, sort, paginate

Cart: Add/update/remove, persistence

Checkout: Shipping form, order creation

(You can add Jest + Supertest later for automated tests.)

🔮 Future Enhancements

Admin panel (product/order management)

Payments (Stripe/PayPal)

Reviews & ratings

Wishlist

Email notifications

Order tracking

Autocomplete search

Multi-image uploads & galleries

User profile & order history

AI recommendations (“You may also like”)

📝 License

ISC

👥 Contributors

Your Name

🙏 Acknowledgments

Next.js team

Express.js team

MongoDB team

Open-source community
