# E-Commerce Application - Technical Architecture

## Overview

This is a full-stack E-Commerce application built with React.js (Next.js), Node.js (Express.js), and MongoDB Atlas. The application provides a complete shopping experience with user authentication, product browsing, shopping cart, and order management.

## System Architecture

### Frontend (Next.js 15)

**Location:** Root directory

**Technology Stack:**
- Next.js 15 with App Router
- React 18
- TypeScript
- Tailwind CSS
- Context API for state management
- Axios for API communication
- React Hook Form + Zod for form validation

**Key Features:**
- Server-side and Client-side rendering
- Responsive design with Tailwind CSS
- Client-side routing with Next.js App Router
- Authentication state management
- Shopping cart management
- Product filtering and sorting
- Order placement

### Backend (Express.js)

**Location:** `backend/` directory

**Technology Stack:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

**Key Features:**
- RESTful API design
- JWT-based authentication
- MongoDB Atlas integration
- Product filtering and sorting
- Order management
- Error handling middleware

### Database (MongoDB Atlas)

**Cloud Database:** MongoDB Atlas

**Collections:**
1. **users** - User accounts and authentication
2. **products** - Product catalog
3. **orders** - Customer orders

## Data Flow

### Authentication Flow

1. User registers/logs in through frontend
2. Frontend sends credentials to `/api/auth/register` or `/api/auth/login`
3. Backend validates credentials and hashes password (for registration)
4. Backend generates JWT token
5. Frontend stores token in localStorage
6. Token is sent with subsequent API requests in Authorization header
7. Backend middleware validates token for protected routes

### Product Browsing Flow

1. User visits home page or products page
2. Frontend calls `/api/products` with optional query parameters
3. Backend queries MongoDB with filters and sorting
4. Backend returns product data
5. Frontend displays products in grid layout
6. User can filter by category, brand, price, rating
7. User can sort by price, rating, popularity

### Shopping Cart Flow

1. User adds products to cart (stored in localStorage)
2. Cart data is managed client-side using Context API
3. User can update quantities or remove items
4. Cart persists across page refreshes via localStorage
5. On checkout, cart items are sent to backend

### Order Placement Flow

1. User proceeds to checkout (requires authentication)
2. User fills shipping details form
3. Frontend sends order data to `/api/orders`
4. Backend validates order data and checks product stock
5. Backend creates order document in MongoDB
6. Backend updates product stock quantities
7. Frontend clears cart and redirects to home page

## API Structure

### Base URL
- Development: `http://localhost:5000/api`
- Production: Set via `NEXT_PUBLIC_API_URL` environment variable

### Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

#### Products
- `GET /api/products` - Get all products
  - Query params: `category`, `brand`, `minPrice`, `maxPrice`, `minRating`, `search`, `sort`, `page`, `limit`
- `GET /api/products/:id` - Get single product

#### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)

## Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  passwordHash: String (required),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Product Schema
```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required),
  category: String (required),
  brand: String (required),
  stock: Number (required),
  image: String (required),
  rating: Number (default: 0),
  reviewCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Order Schema
```javascript
{
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId (ref: Product),
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: Number (required),
  status: String (enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  shippingAddress: {
    name: String,
    address: String,
    city: String,
    postalCode: String,
    country: String,
    contact: String
  },
  paymentMethod: String (enum: ['cod', 'card', 'paypal']),
  paymentStatus: String (enum: ['pending', 'paid', 'failed']),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs before storage
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: All user inputs are validated using express-validator
4. **CORS**: Cross-origin resource sharing configured
5. **Environment Variables**: Sensitive data stored in environment variables
6. **Protected Routes**: JWT middleware protects sensitive endpoints

## State Management

### Frontend State

1. **Authentication State** (Context API)
   - User information
   - Login/logout functions
   - Authentication status

2. **Cart State** (Context API)
   - Cart items
   - Add/remove/update functions
   - Cart total and count

3. **API State** (React Hooks)
   - Loading states
   - Error states
   - Data fetching

## File Structure

```
ecommerce-app/
├── backend/                 # Backend API
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── utils/              # Utility functions
│   ├── scripts/            # Database seeds
│   └── server.js           # Entry point
├── src/                    # Frontend
│   ├── app/                # Next.js app directory
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utilities and API
│   └── ...
└── docs/                   # Documentation
```

## Deployment Architecture

### Frontend Deployment
- **Platform**: Vercel or Netlify
- **Build Command**: `npm run build`
- **Environment Variables**: `NEXT_PUBLIC_API_URL`

### Backend Deployment
- **Platform**: Render, Railway, or Heroku
- **Environment Variables**: `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `NODE_ENV`

### Database
- **Platform**: MongoDB Atlas (Cloud)
- **Connection**: MongoDB connection string in environment variables

## Development Workflow

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file
   npm run dev
   ```

2. **Frontend Setup**
   ```bash
   npm install
   # Create .env.local file
   npm run dev
   ```

3. **Database Setup**
   - Create MongoDB Atlas account
   - Create cluster and database
   - Update connection string in backend/.env
   - Run seed script: `npm run seed`

## Testing

### Manual Testing Checklist
- [ ] User registration
- [ ] User login
- [ ] Product browsing
- [ ] Product filtering
- [ ] Product sorting
- [ ] Add to cart
- [ ] Update cart quantity
- [ ] Remove from cart
- [ ] Checkout process
- [ ] Order placement
- [ ] Order history

## Future Enhancements

1. **Admin Panel**
   - Product management (CRUD)
   - Order management
   - User management
   - Analytics dashboard

2. **Payment Integration**
   - Stripe integration
   - PayPal integration
   - Payment gateway integration

3. **Additional Features**
   - Product reviews and ratings
   - Wishlist functionality
   - Email notifications
   - Order tracking
   - Product search with autocomplete
   - Image upload for products
   - Multi-image product galleries

## Conclusion

This architecture provides a scalable, secure, and maintainable foundation for an E-Commerce application. The separation of concerns between frontend and backend allows for independent scaling and deployment. The use of modern technologies ensures good performance and developer experience.

