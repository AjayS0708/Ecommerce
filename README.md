# E-Commerce Full-Stack Application

A complete full-stack E-Commerce website built with React.js (Next.js), Node.js (Express.js), and MongoDB Atlas. Features user authentication, product browsing, shopping cart, and order management.

## 🚀 Features

### Frontend
- ✅ Responsive design with Tailwind CSS
- ✅ User authentication (Login/Register)
- ✅ Product browsing with filters and sorting
- ✅ Shopping cart management
- ✅ Checkout process
- ✅ Order placement
- ✅ Search functionality
- ✅ Product detail pages
- ✅ Related products recommendations

### Backend
- ✅ RESTful API with Express.js
- ✅ JWT authentication
- ✅ MongoDB Atlas integration
- ✅ Product filtering and sorting
- ✅ Order management
- ✅ Secure password hashing
- ✅ Input validation
- ✅ Error handling

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Context API** - State management
- **Axios** - API communication
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd E-Commerce-App
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**MongoDB Atlas Setup:**
1. Create an account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier works)
3. Create a database user
4. Whitelist your IP address (use `0.0.0.0/0` for development)
5. Get your connection string and update `MONGODB_URI`

**Seed the database:**
```bash
npm run seed
```

**Start the backend server:**
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# From the root directory
npm install
```

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Start the frontend development server:**
```bash
npm run dev
```

The frontend will run on `http://localhost:3000` (or port 9002 as configured)

## 📁 Project Structure

```
E-Commerce-App/
├── backend/                 # Backend API
│   ├── models/             # MongoDB models
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── middleware/         # Express middleware
│   │   └── auth.js
│   ├── utils/              # Utility functions
│   │   └── generateToken.js
│   ├── scripts/            # Database seeds
│   │   └── seedProducts.js
│   ├── server.js           # Entry point
│   └── package.json
├── src/                    # Frontend
│   ├── app/                # Next.js app directory
│   │   ├── (auth)/        # Auth pages
│   │   ├── products/      # Product pages
│   │   ├── cart/          # Cart page
│   │   ├── checkout/      # Checkout page
│   │   └── page.tsx       # Home page
│   ├── components/         # React components
│   │   ├── common/        # Common components
│   │   ├── products/      # Product components
│   │   └── ui/            # UI components
│   ├── hooks/              # Custom hooks
│   │   ├── use-auth.tsx
│   │   └── use-cart.tsx
│   ├── lib/                # Utilities
│   │   ├── api.ts         # API client
│   │   └── types.ts       # TypeScript types
│   └── ...
├── docs/                   # Documentation
│   └── ARCHITECTURE.md    # Architecture document
└── README.md
```

## 🎯 Usage

### Running the Application

1. **Start the backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   - Frontend: `http://localhost:3000` (or port 9002)
   - Backend API: `http://localhost:5000/api`

### API Endpoints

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

## 🔐 Authentication

- Users can register with name, email, and password
- Passwords are hashed using bcryptjs
- JWT tokens are used for authentication
- Tokens are stored in localStorage on the frontend
- Protected routes require valid JWT token

## 🛒 Shopping Flow

1. Browse products on the home page or products page
2. Filter and sort products by various criteria
3. View product details
4. Add products to cart
5. Manage cart items (update quantity, remove items)
6. Proceed to checkout (requires authentication)
7. Fill shipping details
8. Place order
9. Order is stored in database

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` - Your backend API URL
4. Deploy

### Backend (Render/Railway)

1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables:
   - `PORT` - Server port
   - `MONGODB_URI` - MongoDB connection string
   - `JWT_SECRET` - JWT secret key
   - `JWT_EXPIRE` - JWT expiration time
   - `NODE_ENV` - Environment (production)
4. Deploy

### Database (MongoDB Atlas)

- Already deployed on MongoDB Atlas
- Update connection string in backend environment variables

## 📚 Documentation

- [Architecture Document](./docs/ARCHITECTURE.md) - Detailed system architecture
- [Backend README](./backend/README.md) - Backend API documentation

## 🧪 Testing

### Manual Testing

1. **User Registration**
   - Register a new user
   - Verify email validation
   - Verify password requirements

2. **User Login**
   - Login with registered credentials
   - Verify JWT token storage

3. **Product Browsing**
   - Browse products
   - Test filters (category, brand, price, rating)
   - Test sorting options
   - Test search functionality

4. **Shopping Cart**
   - Add products to cart
   - Update quantities
   - Remove items
   - Verify cart persistence

5. **Checkout**
   - Fill shipping form
   - Place order
   - Verify order creation

## 🔮 Future Enhancements

- [ ] Admin panel for product management
- [ ] Payment integration (Stripe, PayPal)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Order tracking
- [ ] Product search with autocomplete
- [ ] Image upload for products
- [ ] Multi-image product galleries
- [ ] User profile management
- [ ] Order history page

## 📝 License

ISC

## 👥 Contributors

- Your Name

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Express.js team for the robust backend framework
- MongoDB for the database solution
- All open-source contributors

---

**Note:** This is a full-stack application for learning and demonstration purposes. For production use, additional security measures, error handling, and testing should be implemented.
