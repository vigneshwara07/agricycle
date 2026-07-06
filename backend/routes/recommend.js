const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @route   POST /api/recommend
// @desc    Return products based on wasteType
router.post('/', async (req, res) => {
    try {
        const { wasteType, quantity } = req.body;

        if (!wasteType) {
            return res.status(400).json({ message: 'Waste type is required' });
        }

        // Logic to recommend products based on wasteType
        // For example, we search for products that have the same wasteType, 
        // or we return some static recommendations based on wasteType logic
        
        let products = await Product.find({ 
            $or: [
                { wasteType: { $regex: new RegExp(wasteType, 'i') } },
                { title: { $regex: new RegExp(wasteType, 'i') } },
                { description: { $regex: new RegExp(wasteType, 'i') } }
            ]
        });

        // If no products match in db, provide some default recommendations for demo
        if (products.length === 0) {
            products = [
                {
                    _id: 'rec1',
                    name: `Biochar from ${wasteType}`,
                    description: `High quality biochar produced from ${wasteType}.`,
                    price: 42,
                    wasteType: wasteType
                },
                {
                    _id: 'rec2',
                    name: `Compost from ${wasteType}`,
                    description: `Organic compost suitable for farming, derived from ${wasteType}.`,
                    price: 15,
                    wasteType: wasteType
                }
            ];
        } else {
             // Map to ensure name is populated if missing
             products = products.map(p => ({
                 _id: p._id,
                 name: p.name || p.title,
                 description: p.description || 'No description available',
                 price: p.price,
                 wasteType: p.wasteType || wasteType
             }));
        }

        res.json({ recommendations: products });
    } catch (err) {
        console.error('Recommend Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching recommendations' });
    }
});

module.exports = router;
