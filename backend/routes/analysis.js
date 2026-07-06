const express = require('express');
const router = express.Router();
const Analysis = require('../models/Analysis');

// @route   GET /api/analysis
// @desc    Get all analyses for a user (dummy: returns latest logic)
router.get('/', async (req, res) => {
    try {
        // In a real app, filter by req.user.id
        const analyses = await Analysis.find().sort({ createdAt: -1 });
        res.json(analyses);
    } catch (err) {
        console.error('Fetch Analysis Error:', err.message);
        res.status(500).json({ message: 'Server error while fetching analysis' });
    }
});

// @route   POST /api/analysis
// @desc    Submit a new waste analysis
router.post('/', async (req, res) => {
    try {
        const { user, wasteType, quantity, unit, topRecommendation, estimatedProfit, processingCost } = req.body;

        const newAnalysis = new Analysis({
            user,
            wasteType,
            quantity,
            unit,
            topRecommendation,
            estimatedProfit,
            processingCost,
            sustainabilityImpact: {
                co2Prevented: (quantity * 0.48).toFixed(2), // dummy calculation
                wasteDiverted: quantity,
                energyGenerated: (quantity * 0.27).toFixed(2), // dummy calculation
            }
        });

        const savedAnalysis = await newAnalysis.save();
        res.status(201).json(savedAnalysis);
    } catch (err) {
        console.error('Post Analysis Error:', err.message);
        res.status(500).json({ message: 'Server error while saving analysis' });
    }
});

module.exports = router;
