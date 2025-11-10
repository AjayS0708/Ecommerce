🛍️ E-Commerce Full-Stack Application

A complete full-stack e-commerce web application built with React.js (Next.js), Node.js (Express.js), and MongoDB Atlas.
Features user authentication, product browsing, shopping cart, and order management — all within a responsive and modern UI.

🚀 Features
🖥️ Frontend

✅ Responsive design using Tailwind CSS

✅ User Authentication (Login / Register)

✅ Product browsing with filters and sorting

✅ Shopping cart management

✅ Checkout and order placement

✅ Search functionality

✅ Product detail pages

✅ Related product recommendations

⚙️ Backend

✅ RESTful API with Express.js

✅ JWT Authentication

✅ MongoDB Atlas integration

✅ Product filtering, sorting & pagination

✅ Order management

✅ Secure password hashing (bcryptjs)

✅ Input validation (express-validator)

✅ Centralized error handling

🧩 Tech Stack
Frontend

Next.js 15 – React framework with App Router

TypeScript – Type safety

Tailwind CSS – Styling

Context API – State management

Axios – API communication

React Hook Form – Form handling

Zod – Schema validation

Backend

Node.js – Runtime environment

Express.js – Web framework

MongoDB Atlas – Cloud database

Mongoose – ODM for MongoDB

JWT – Authentication

bcryptjs – Password hashing

express-validator – Input validation

📋 Prerequisites

Node.js v18 or higher

npm or yarn

MongoDB Atlas account (free tier works)

Git installed

🔧 Installation & Setup
1️⃣ Clone the Repository
git clone <repository-url>
cd E-Commerce-App

2️⃣ Backend Setup
cd backend
npm install


Create a .env file in the backend directory:

PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development

MongoDB Atlas Setup:

Create an account at mongodb.com/cloud/atlas

Create a cluster (free tier works)

Create a database user

Whitelist your IP (use 0.0.0.0/0 for dev)

Copy your connection string and update MONGODB_URI

Seed the Database:
npm run seed

Start the Backend Server:
npm run dev


Backend runs at → http://localhost:5000

3️⃣ Frontend Setup

From the root directory:

npm install


Create a .env.local file in the root directory:

NEXT_PUBLIC_API_URL=http://localhost:5000/api


Start the frontend development server:

npm run dev


Frontend runs at → http://localhost:3000

📁 Project Structure
E-Commerce-App/
├── backend/                     # Backend API
│   ├── models/                  # MongoDB models
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/                  # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── middleware/              # Middleware (auth, error)
│   ├── utils/                   # Utility functions
│   ├── scripts/                 # Database seeds
│   ├── server.js                # Entry point
│   └── package.json
│
├── src/                         # Frontend (Next.js)
│   ├── app/                     # App Router pages
│   │   ├── (auth)/              # Auth pages
│   │   ├── products/            # Product pages
│   │   ├── cart/                # Cart page
│   │   ├── checkout/            # Checkout page
│   │   └── page.tsx             # Home page
│   ├── components/              # React components
│   ├── hooks/                   # Custom hooks
│   ├── lib/                     # API client, types
│   └── ...
│
├── docs/                        # Documentation
│   └── ARCHITECTURE.md
└── README.md

🎯 Usage
Run the Backend
cd backend
npm run dev

Run the Frontend
npm run dev

Access:

Frontend: http://localhost:3000

Backend API: http://localhost:5000/api

🔗 API Endpoints
Authentication

POST /api/auth/register → Register new user

POST /api/auth/login → Login user

GET /api/auth/me → Get current user (Protected)

Products

GET /api/products → Get all products
Query: category, brand, minPrice, maxPrice, minRating, search, sort, page, limit

GET /api/products/:id → Get single product

Orders

POST /api/orders → Create order (Protected)

GET /api/orders → Get user orders (Protected)

GET /api/orders/:id → Get single order (Protected)

🔐 Authentication

Users register with name, email, and password

Passwords hashed using bcryptjs

JWT tokens used for authentication

Tokens stored in localStorage (for dev)

Protected routes require valid JWT token

⚠️ For production, consider using httpOnly cookies and refresh tokens for better security.

🛒 Shopping Flow

Browse products (home or product page)

Filter/sort/search products

View product details

Add to cart

Manage cart items (update, remove)

Checkout (auth required)

Fill shipping details & place order

Orders stored in MongoDB

📱 Responsive Design

Fully responsive on:
💻 Desktop · 📱 Mobile · 📟 Tablet

🚀 Deployment
Frontend (Vercel / Netlify)

Push code to GitHub

Connect repository to Vercel or Netlify

Add environment variable:

NEXT_PUBLIC_API_URL=<your-backend-url>/api


Deploy!

Backend (Render / Railway)

Push backend to GitHub

Connect to Render or Railway

Add environment variables:

PORT=5000
MONGODB_URI=<your-cluster-uri>
JWT_SECRET=<secret>
JWT_EXPIRE=7d
NODE_ENV=production


Deploy and verify /api/products

Database (MongoDB Atlas)

Hosted in MongoDB Atlas

Update connection string in .env before deploy

📚 Documentation

ARCHITECTURE.md — detailed architecture & system flow

Backend README — API documentation

🧪 Manual Testing
User Registration

Register new user

Check email & password validation

Login

Login with credentials

Verify JWT token stored

Product Browsing

Test category, brand, price, rating filters

Test sorting & search

Cart

Add / Update / Remove items

Check persistence

Checkout

Fill form, place order

Verify order in DB

🔮 Future Enhancements

🧑‍💼 Admin dashboard for product management

💳 Payment gateway integration (Stripe, PayPal)

⭐ Product reviews & ratings

💖 Wishlist functionality

✉️ Email notifications

🚚 Order tracking

🔍 Autocomplete search

🖼️ Image upload & multiple product galleries

👤 User profile & order history

🧠 AI-based product recommendations

📝 License

ISC License — open source for learning & demonstration purposes.

For production, strengthen security, error handling, and testing coverage.

👥 Contributors

Your Name

🙏 Acknowledgments

Next.js Team – for the frontend framework

Express.js Team – for backend robustness

MongoDB Atlas – for cloud database hosting

Open Source Community – for continuous inspiration
