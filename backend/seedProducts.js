import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import connectDB from './config/db.js';

dotenv.config();

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Premium cotton t-shirt with a comfortable fit. Perfect for everyday wear.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
    category: "t-shirts",
    sizes: ["S", "M", "L", "XL"],
    stock: 50
  },
  {
    name: "Black Cotton Hoodie",
    description: "Cozy fleece-lined hoodie with kangaroo pocket. Great for cool weather.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop",
    category: "hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 30
  },
  {
    name: "Dark Blue Skinny Jeans",
    description: "Stylish skinny fit jeans made from premium denim. Classic 5-pocket design.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop",
    category: "jeans",
    sizes: ["S", "M", "L", "XL"],
    stock: 25
  },
  {
    name: "Floral Summer Dress",
    description: "Light and airy summer dress with beautiful floral pattern. Perfect for warm days.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 20
  },
  {
    name: "Leather Bomber Jacket",
    description: "Premium leather bomber jacket with quilted lining. A timeless classic.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    stock: 15
  },
  {
    name: "Graphic Print T-Shirt",
    description: "Eye-catching graphic tee with modern design. Made from soft cotton blend.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=600&fit=crop",
    category: "t-shirts",
    sizes: ["S", "M", "L", "XL"],
    stock: 40
  },
  {
    name: "Gray Zip-Up Hoodie",
    description: "Comfortable zip-up hoodie with adjustable drawstring hood. Perfect for layering.",
    price: 64.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=600&fit=crop",
    category: "hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 35
  },
  {
    name: "High-Waisted Straight Jeans",
    description: "Flattering high-waisted jeans with a straight leg cut. Vintage-inspired style.",
    price: 84.99,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop",
    category: "jeans",
    sizes: ["S", "M", "L", "XL"],
    stock: 30
  },
  {
    name: "Elegant Black Dress",
    description: "Sophisticated black dress suitable for formal occasions. Classic and timeless.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1566479179817-0f1b4ad2b14b?w=500&h=600&fit=crop",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 18
  },
  {
    name: "Denim Jacket",
    description: "Classic blue denim jacket with vintage wash. A wardrobe essential.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5a?w=500&h=600&fit=crop",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    stock: 25
  },
  {
    name: "Running Sneakers",
    description: "Lightweight running shoes with excellent cushioning and support.",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop",
    category: "shoes",
    sizes: ["S", "M", "L", "XL"],
    stock: 40
  },
  {
    name: "Oversized Sweater",
    description: "Cozy oversized sweater perfect for chilly days. Soft knit fabric.",
    price: 74.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop",
    category: "hoodies",
    sizes: ["S", "M", "L", "XL"],
    stock: 22
  },
  {
    name: "Casual Midi Dress",
    description: "Comfortable midi dress perfect for casual outings. Soft jersey fabric.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=600&fit=crop",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 28
  },
  {
    name: "Vintage Band T-Shirt",
    description: "Retro-style band t-shirt with distressed print. Soft cotton material.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=600&fit=crop",
    category: "t-shirts",
    sizes: ["S", "M", "L", "XL"],
    stock: 33
  },
  {
    name: "Ripped Boyfriend Jeans",
    description: "Trendy boyfriend jeans with stylish rips and relaxed fit.",
    price: 72.99,
    image: "https://images.unsplash.com/photo-1584370848010-d7fe6bc6479a?w=500&h=600&fit=crop",
    category: "jeans",
    sizes: ["S", "M", "L", "XL"],
    stock: 27
  },
  {
    name: "Windbreaker Jacket",
    description: "Lightweight windbreaker jacket perfect for outdoor activities.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&h=600&fit=crop",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    stock: 32
  },
  {
    name: "Canvas Backpack",
    description: "Durable canvas backpack with multiple compartments. Perfect for daily use.",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop",
    category: "accessories",
    sizes: ["S", "M", "L"],
    stock: 20
  },
  {
    name: "Polo Shirt",
    description: "Classic polo shirt with three-button placket. Smart casual style.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=600&fit=crop",
    category: "t-shirts",
    sizes: ["S", "M", "L", "XL"],
    stock: 38
  },
  {
    name: "Wrap Dress",
    description: "Elegant wrap dress with three-quarter sleeves. Flattering for all body types.",
    price: 94.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 24
  },
  {
    name: "Fleece Pullover",
    description: "Warm fleece pullover with quarter-zip design. Great for outdoor activities.",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5a?w=500&h=600&fit=crop",
    category: "hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 29
  },
  {
    name: "Wide-Leg Jeans",
    description: "On-trend wide-leg jeans with high waist. Comfortable and stylish.",
    price: 88.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=600&fit=crop",
    category: "jeans",
    sizes: ["S", "M", "L", "XL"],
    stock: 26
  },
  {
    name: "Puffer Vest",
    description: "Insulated puffer vest for extra warmth. Perfect for layering.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=600&fit=crop",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    stock: 21
  },
  {
    name: "Baseball Cap",
    description: "Classic baseball cap with adjustable strap. Available in multiple colors.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&h=600&fit=crop",
    category: "accessories",
    sizes: ["S", "M", "L"],
    stock: 45
  },
  {
    name: "Maxi Dress",
    description: "Flowing maxi dress with bohemian print. Perfect for summer events.",
    price: 109.99,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=600&fit=crop",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 19
  }
];

const seedData = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Products cleared');
    
    // Insert new products
    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();