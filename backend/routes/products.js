const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        console.error('Fetch Products Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching products' });
    }
});

// @route   GET /api/products/:id
// @desc    Get product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        console.error('Fetch Product Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching product' });
    }
});

// @route   POST /api/products
// @desc    Create a new product listing
router.post('/', async (req, res) => {
    try {
        const { title, category, price, unit, location, image, seller, sellerName, description } = req.body;

        if (!title || !category || !price || !seller || !sellerName) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const newProduct = new Product({
            title,
            category,
            price,
            unit,
            location,
            image,
            seller,
            sellerName,
            description,
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        console.error('Create Product Error:', err.message);
        res.status(500).json({ message: 'Server error while creating product listing' });
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product listing
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        await product.deleteOne();
        res.json({ message: 'Product listing removed successfully' });
    } catch (err) {
        console.error('Delete Product Error:', err.message);
        res.status(500).json({ message: 'Server error while deleting product' });
    }
});

module.exports = router;
