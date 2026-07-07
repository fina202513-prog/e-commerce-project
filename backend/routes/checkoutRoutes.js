const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// Apply authentication to all checkout routes
router.use(protect);

// Process checkout
router.post('/', async (req, res) => {
  try {
    const { shippingAddress, paymentMethod = 'Cash on Delivery' } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Calculate totals
    let totalAmount = 0;
    const orderItems = cart.items.map(item => {
      const price = item.productId.price;
      const quantity = item.quantity;
      totalAmount += price * quantity;
      
      return {
        product: item.productId._id,
        name: item.productId.name,
        quantity: quantity,
        price: price
      };
    });

    // Calculate shipping and tax (example calculations)
    const shippingPrice = totalAmount > 100 ? 0 : 10;
    const taxPrice = totalAmount * 0.1; // 10% tax
    const totalPrice = totalAmount + shippingPrice + taxPrice;

    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: paymentMethod === 'Cash on Delivery' ? false : true,
      paidAt: paymentMethod === 'Cash on Delivery' ? null : Date.now()
    });

    // Clear the cart after successful order
    await Cart.findOneAndDelete({ userId: req.user._id });

    // Generate order ID
    const orderId = 'ORD' + Date.now();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderId: orderId,
      order: order,
      amount: totalPrice,
      items: orderItems,
      shippingAddress: shippingAddress
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get checkout summary
router.get('/summary', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.json({ items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 });
    }

    let subtotal = 0;
    const items = cart.items.map(item => {
      const price = item.productId.price;
      const quantity = item.quantity;
      subtotal += price * quantity;
      
      return {
        productId: item.productId._id,
        name: item.productId.name,
        price: price,
        quantity: quantity,
        total: price * quantity
      };
    });

    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    res.json({
      items,
      subtotal,
      shipping,
      tax,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;