const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// @route   GET /api/orders
// @desc    Get all orders for a user
router.get('/', async (req, res) => {
    try {
        // In a real app, filter for buyer or seller
        const orders = await Order.find()
            .populate('product')
            .populate('buyer', 'name email')
            .populate('seller', 'name email')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error('Fetch Orders Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching orders' });
    }
});

// @route   POST /api/orders
// @desc    Place a new order
router.post('/', async (req, res) => {
    try {
        const { product, buyer, seller, quantity, totalPrice } = req.body;

        if (!product || !buyer || !seller || !quantity || !totalPrice) {
            return res.status(400).json({ message: 'Missing required order details' });
        }

        const newOrder = new Order({
            product,
            buyer,
            seller,
            quantity,
            totalPrice,
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (err) {
        console.error('Create Order Error:', err.message);
        res.status(500).json({ message: 'Server error while placing order' });
    }
});

module.exports = router;
