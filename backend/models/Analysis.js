const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    wasteType: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    unit: {
        type: String,
        default: 'kg',
    },
    topRecommendation: {
        type: String,
        required: true,
    },
    confidenceScore: {
        type: Number,
        default: 85,
    },
    estimatedProfit: {
        type: Number,
        required: true,
    },
    processingCost: {
        type: Number,
        required: true,
    },
    sustainabilityImpact: {
        co2Prevented: Number,
        wasteDiverted: Number,
        energyGenerated: Number,
    },
    status: {
        type: String,
        enum: ['Pending', 'Completed', 'Processed'],
        default: 'Completed',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Analysis', analysisSchema);
