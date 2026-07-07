const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('./models/Category');

const categories = [
  { name: 'Mobiles', description: 'Smartphones and mobile devices' },
  { name: 'Laptops', description: 'Notebooks and computers' },
  { name: 'Accessories', description: 'Phone cases, chargers, and more' },
  { name: 'Electronics', description: 'Electronic devices and gadgets' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    await Category.deleteMany({});
    await Category.insertMany(categories);
    console.log('Categories added successfully');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });