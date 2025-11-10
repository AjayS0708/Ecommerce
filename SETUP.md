# Quick Setup Guide

This guide will help you get the E-Commerce application up and running quickly.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)
- Git

## Step-by-Step Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd E-Commerce-App

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (choose the free tier)
4. Wait for the cluster to be created (2-3 minutes)
5. Click "Connect" → "Connect your application"
6. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
7. Replace `<password>` with your database user password
8. Replace `<dbname>` with `ecommerce`

### 3. Backend Configuration

1. Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env
```

2. Add the following to `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_to_something_random
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** 
- Replace `your-username` and `your-password` with your MongoDB Atlas credentials
- Replace `cluster.mongodb.net` with your actual cluster URL
- Change `JWT_SECRET` to a random string (you can generate one online)

3. Seed the database with sample products:

```bash
npm run seed
```

You should see:
```
✅ MongoDB Connected
🗑️  Cleared existing products
✅ Seeded 16 products
```

4. Start the backend server:

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on port 5000
📡 Environment: development
```

### 4. Frontend Configuration

1. Create a `.env.local` file in the root directory:

```bash
# From the root directory
touch .env.local
```

2. Add the following to `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. Start the frontend development server:

```bash
# From the root directory
npm run dev
```

The frontend will start on `http://localhost:9002` (or the port configured in package.json).

### 5. Access the Application

1. Open your browser and navigate to `http://localhost:9002` (or the port shown in the terminal)
2. You should see the home page with featured products
3. Try registering a new user account
4. Browse products and add them to your cart
5. Proceed to checkout and place an order

## Troubleshooting

### Backend Issues

**Problem:** MongoDB connection error
- **Solution:** Check your MongoDB Atlas connection string in `.env`
- Make sure you've whitelisted your IP address in MongoDB Atlas
- Verify your database user credentials are correct

**Problem:** Port 5000 already in use
- **Solution:** Change the `PORT` in `backend/.env` to another port (e.g., 5001)
- Update `NEXT_PUBLIC_API_URL` in `.env.local` to match

**Problem:** JWT_SECRET not set
- **Solution:** Make sure you've set `JWT_SECRET` in `backend/.env`

### Frontend Issues

**Problem:** Cannot connect to backend API
- **Solution:** 
  - Make sure the backend server is running
  - Check that `NEXT_PUBLIC_API_URL` in `.env.local` matches your backend URL
  - Check browser console for CORS errors (backend should handle CORS)

**Problem:** Products not loading
- **Solution:**
  - Make sure you've run `npm run seed` in the backend directory
  - Check that the backend is running and accessible
  - Check browser console for errors

**Problem:** Authentication not working
- **Solution:**
  - Make sure JWT_SECRET is set in backend/.env
  - Check browser console for errors
  - Clear localStorage and try again

### Database Issues

**Problem:** Seed script fails
- **Solution:**
  - Check MongoDB connection string
  - Make sure your IP is whitelisted in MongoDB Atlas
  - Verify database user has read/write permissions

## Testing the Application

### 1. User Registration
- Go to `/signup`
- Fill in name, email, and password
- Click "Sign Up"
- You should be redirected to the home page

### 2. User Login
- Go to `/login`
- Enter your email and password
- Click "Log In"
- You should be redirected to the home page
- Your name should appear in the navbar

### 3. Product Browsing
- Go to `/products`
- Try different filters (category, brand, price, rating)
- Try different sorting options
- Search for products

### 4. Shopping Cart
- Add products to cart from product pages
- Go to `/cart`
- Update quantities
- Remove items
- Verify cart total

### 5. Checkout
- Go to `/checkout` (requires authentication)
- Fill in shipping details
- Click "Place Order"
- You should see a success message
- Cart should be cleared

## Next Steps

- Read the [Architecture Document](./docs/ARCHITECTURE.md) for detailed system architecture
- Read the [Backend README](./backend/README.md) for API documentation
- Read the [Main README](./README.md) for general information

## Deployment

See the main [README.md](./README.md) for deployment instructions to Vercel/Netlify (frontend) and Render/Railway (backend).

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Check the browser console for errors
3. Check the backend server logs
4. Verify all environment variables are set correctly
5. Make sure all dependencies are installed

## Notes

- The application uses localStorage for cart and authentication tokens
- Cart data persists across page refreshes
- Authentication tokens expire after 7 days (configurable)
- The database is seeded with 16 sample products
- All products use placeholder images from Unsplash

Happy coding! 🚀

