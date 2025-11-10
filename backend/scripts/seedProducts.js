const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Chronos Watch',
    description: 'A masterpiece of precision and style. The Chronos Watch is crafted for those who appreciate the finer things in life. With its stainless steel case and sapphire crystal glass, it is as durable as it is elegant.',
    price: 499.99,
    category: 'Accessories',
    brand: 'Timeless',
    stock: 15,
    rating: 4.8,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  },
  {
    name: 'Terra Boots',
    description: 'Conquer any terrain with the Terra Boots. Made from genuine full-grain leather and a rugged all-terrain sole, these boots offer unparalleled comfort and durability for your adventures.',
    price: 189.99,
    category: 'Footwear',
    brand: 'Nomad',
    stock: 32,
    rating: 4.6,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1544966503-7d0e8ba9b4d1?w=500',
  },
  {
    name: 'Serene Vase',
    description: 'Add a touch of minimalist elegance to your home with the Serene Vase. Its clean lines and matte white finish make it a perfect centerpiece for any room, with or without flowers.',
    price: 49.99,
    category: 'Home Goods',
    brand: 'Aesthetica',
    stock: 50,
    rating: 4.9,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
  },
  {
    name: 'Aura Headphones',
    description: 'Immerse yourself in pure sound with Aura Headphones. Featuring active noise-cancellation and a 30-hour battery life, they are your perfect companion for music, podcasts, and calls.',
    price: 249.99,
    category: 'Electronics',
    brand: 'Sonic',
    stock: 25,
    rating: 4.7,
    reviewCount: 150,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  },
  {
    name: 'The Odyssey Journal',
    description: 'Capture your thoughts and stories in The Odyssey Journal. Bound in rich, supple leather and filled with high-quality cream paper, it is a timeless piece for any writer or dreamer.',
    price: 39.99,
    category: 'Stationery',
    brand: 'Papyrus',
    stock: 100,
    rating: 4.9,
    reviewCount: 302,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
  },
  {
    name: 'Urban Explorer Backpack',
    description: 'Navigate the city in style with the Urban Explorer Backpack. Its sleek, water-resistant design includes a padded laptop compartment and multiple pockets for all your essentials.',
    price: 129.99,
    category: 'Accessories',
    brand: 'Nomad',
    stock: 40,
    rating: 4.5,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  },
  {
    name: 'Zen Candle Set',
    description: 'Create a tranquil atmosphere with the Zen Candle Set. This set of three soy wax candles features calming scents of lavender, chamomile, and sandalwood to help you unwind.',
    price: 59.99,
    category: 'Home Goods',
    brand: 'Aesthetica',
    stock: 60,
    rating: 4.8,
    reviewCount: 180,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500',
  },
  {
    name: 'Helios Desk Lamp',
    description: 'Illuminate your workspace with the Helios Desk Lamp. Its adjustable wooden arm and warm, flicker-free LED light reduce eye strain and add a touch of modern design to your desk.',
    price: 89.99,
    category: 'Home Goods',
    brand: 'Aesthetica',
    stock: 35,
    rating: 4.7,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
  },
  {
    name: 'Aqua-Pure Bottle',
    description: 'Stay hydrated with the Aqua-Pure Bottle. This insulated stainless steel bottle keeps your drinks cold for 24 hours or hot for 12, with a sleek, minimalist design.',
    price: 34.99,
    category: 'Accessories',
    brand: 'ActiveLife',
    stock: 120,
    rating: 4.9,
    reviewCount: 450,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
  },
  {
    name: 'Orion Sunglasses',
    description: 'Protect your eyes with style. The Orion Sunglasses feature polarized lenses and a lightweight, durable frame, offering 100% UV protection and a timeless look.',
    price: 79.99,
    category: 'Accessories',
    brand: 'Timeless',
    stock: 75,
    rating: 4.6,
    reviewCount: 130,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
  },
  {
    name: 'Evergreen Plant',
    description: 'Bring life to your space with the Evergreen Plant. This low-maintenance indoor plant comes in a stylish ceramic pot, perfect for adding a touch of nature to your home or office.',
    price: 44.99,
    category: 'Home Goods',
    brand: 'Aesthetica',
    stock: 40,
    rating: 4.8,
    reviewCount: 95,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
  },
  {
    name: 'Aero-Drone X1',
    description: 'Capture breathtaking aerial footage with the Aero-Drone X1. Featuring a 4K camera, 30-minute flight time, and intelligent flight modes, it\'s the perfect drone for beginners and pros alike.',
    price: 799.99,
    category: 'Electronics',
    brand: 'Sonic',
    stock: 18,
    rating: 4.7,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500',
  },
  {
    name: 'Comfy Hoodie',
    description: 'The ultimate in comfort and style. Our Comfy Hoodie is made from a premium cotton blend, featuring a soft fleece interior and a modern, relaxed fit. Perfect for lounging or a casual day out.',
    price: 69.99,
    category: 'Apparel',
    brand: 'CozyWear',
    stock: 80,
    rating: 4.9,
    reviewCount: 250,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
  },
  {
    name: 'RetroShot Camera',
    description: 'Experience the charm of film photography with the RetroShot Camera. This vintage-inspired camera is fully manual, offering a rewarding and authentic photographic experience.',
    price: 299.99,
    category: 'Electronics',
    brand: 'Timeless',
    stock: 22,
    rating: 4.8,
    reviewCount: 76,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
  },
  {
    name: 'Cosmic Dream Painting',
    description: 'A vibrant abstract canvas that will be the focal point of any room. "Cosmic Dream" is a hand-painted piece that evokes the beauty and mystery of the universe.',
    price: 349.99,
    category: 'Home Goods',
    brand: 'Artisan Creations',
    stock: 5,
    rating: 5.0,
    reviewCount: 23,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500',
  },
  {
    name: 'Artisan Coffee Brewer',
    description: 'Brew the perfect cup every time with the Artisan Coffee Brewer. This pour-over set is designed for coffee enthusiasts, giving you full control over your brew for a superior taste.',
    price: 74.99,
    category: 'Home Goods',
    brand: 'Morning Ritual',
    stock: 55,
    rating: 4.8,
    reviewCount: 198,
    image: 'https://images.unsplash.com/photo-1517668808823-bfce4f30a305?w=500',
  },
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

