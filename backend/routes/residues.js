const express = require('express');
const router = express.Router();
const Residue = require('../models/Residue');
const Product = require('../models/Product');

// @route   GET /api/residues/:id
// @desc    Get residue details by ID or Name
router.get('/:id', async (req, res) => {
    try {
        let residue;
        
        // Check if the id is a valid MongoDB ObjectId
        if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
            residue = await Residue.findById(req.params.id);
            // Fallback: search in Products if not in Residues
            if (!residue) {
                const product = await Product.findById(req.params.id);
                if (product) {
                    residue = {
                        _id: product._id,
                        name: product.title || product.name,
                        quantity: 1000, // mock quantity
                        price: product.price,
                        description: product.description || 'No description available',
                        uses: ['Biochar', 'Compost', 'Energy'],
                        environmentalBenefits: 'Reduces carbon footprint and prevents air pollution from burning.'
                    };
                }
            }
        } else {
            // Search by name
            residue = await Residue.findOne({ name: { $regex: new RegExp(req.params.id, 'i') } });
        }

        if (!residue) {
            return res.status(404).json({ message: 'Residue not found' });
        }

        res.json(residue);
    } catch (err) {
        console.error('Fetch Residue Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching residue details' });
    }
});

// @route   GET /api/residues
// @desc    Get all residues
router.get('/', async (req, res) => {
    try {
        const residues = await Residue.find().sort({ createdAt: -1 });
        res.json(residues);
    } catch (err) {
        console.error('Fetch Residues Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching residues' });
    }
});

module.exports = router;
