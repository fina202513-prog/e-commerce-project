const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// all products with optional filters
router.get('/', async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice } = req.query;
    
    let query = {};
    
    // search filter
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    // category filter
    if (category) {
      query.category = category;
    }
    
    // price filter 
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// one product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// top selling products
router.get('/filter/top-selling', async (req, res) => {
  try {
    const products = await Product.find({ topSelling: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// offer products
router.get('/filter/offers', async (req, res) => {
  try {
    const products = await Product.find({ offer: { $ne: '' } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;