# E-Commerce Backend API

A robust Node.js + Express.js backend API for the E-Commerce application with MongoDB Atlas integration and JWT authentication.

## Features

- ✅ User Authentication (Register, Login) with JWT
- ✅ Product Management (CRUD operations)
- ✅ Advanced Product Filtering and Sorting
- ✅ Order Management
- ✅ MongoDB Atlas Integration
- ✅ Secure Password Hashing with bcrypt
- ✅ JWT Token-based Authentication
- ✅ Error Handling Middleware
- ✅ Input Validation with express-validator

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use `0.0.0.0/0` for development)
5. Get your connection string and update `MONGODB_URI` in `.env`

### 4. Seed Database

To populate the database with sample products:

```bash
npm run seed
```

Or manually:

```bash
node scripts/seedProducts.js
```

### 5. Run the Server

**Development mode (with nodemon):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000` (or the port specified in `.env`).

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products

- `GET /api/products` - Get all products (with filters and sorting)
  - Query params: `category`, `brand`, `minPrice`, `maxPrice`, `minRating`, `search`, `sort`, `page`, `limit`
- `GET /api/products/:id` - Get single product by ID

### Orders

- `POST /api/orders` - Create a new order (Protected)
- `GET /api/orders` - Get all orders for current user (Protected)
- `GET /api/orders/:id` - Get single order by ID (Protected)

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    // response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [] // validation errors if any
}
```

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

Tokens are obtained from the login/register endpoints and stored in localStorage on the frontend.

## Database Schema

### User
- `name` (String, required)
- `email` (String, required, unique)
- `passwordHash` (String, required)
- `role` (String, enum: ['user', 'admin'], default: 'user')

### Product
- `name` (String, required)
- `description` (String, required)
- `price` (Number, required)
- `category` (String, required)
- `brand` (String, required)
- `stock` (Number, required)
- `image` (String, required)
- `rating` (Number, default: 0)
- `reviewCount` (Number, default: 0)

### Order
- `userId` (ObjectId, ref: User)
- `items` (Array of order items)
- `total` (Number, required)
- `status` (String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
- `shippingAddress` (Object)
- `paymentMethod` (String, enum: ['cod', 'card', 'paypal'])
- `paymentStatus` (String, enum: ['pending', 'paid', 'failed'])

## Deployment

### Suggested Platforms

- **Render** - [render.com](https://render.com)
- **Railway** - [railway.app](https://railway.app)
- **Heroku** - [heroku.com](https://heroku.com)

### Environment Variables for Production

Make sure to set all environment variables in your hosting platform's environment settings.

## License

ISC

