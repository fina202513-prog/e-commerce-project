const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const products = [
  {
    name: 'iPhone 15 Pro',
    category: 'Mobiles',
    price: 79999,
    stock: 15,
    rating: 4.5,
    topSelling: true,
    offer: '10% off',
    description: 'Latest iPhone with A17 Pro chip',
    image: 'https://example.com/iphone.jpg'
  },
  {
    name: 'Samsung Galaxy S24',
    category: 'Mobiles',
    price: 69999,
    stock: 20,
    rating: 4.3,
    topSelling: true,
    offer: '',
    description: 'Premium Samsung smartphone',
    image: 'https://example.com/samsung.jpg'
  },
  {
    name: 'Dell XPS 15',
    category: 'Laptops',
    price: 129999,
    stock: 8,
    rating: 4.7,
    topSelling: false,
    offer: '15% off',
    description: 'High-performance laptop',
    image: 'https://example.com/dell.jpg'
  },
  // add more products as needed
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    await Product.deleteMany({}); // old data remove
    await Product.insertMany(products);
    console.log('Sample data inserted');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });