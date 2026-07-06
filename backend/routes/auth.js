const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   POST /api/auth/signup
// @desc    Register a new user
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, role, location, language } = req.body;

        // Basic Validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please enter all required fields' });
        }

        // Check for existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create new user (In a real app, hash password!)
        const newUser = new User({
            name,
            email,
            password,
            role,
            location,
            language,
        });

        const savedUser = await newUser.save();
        res.status(201).json({
            message: 'User registered successfully!',
            user: {
                id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email,
                role: savedUser.role,
            },
        });
    } catch (err) {
        console.error('Signup Error:', err.message);
        res.status(500).json({ message: 'Server error during signup' });
    }
});

// @route   POST /api/auth/signin
// @desc    Authenticate user
router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic Validation
        if (!email || !password) {
            return res.status(400).json({ message: 'Please enter all required fields' });
        }

        // Check for user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password (In a real app, compare hashed password!)
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.json({
            message: 'Logged in successfully!',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        console.error('Signin Error:', err.message);
        res.status(500).json({ message: 'Server error during signin' });
    }
});

module.exports = router;
