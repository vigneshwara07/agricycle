const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    name: {
        type: String,
    },
    wasteType: {
        type: String,
    },
    category: {
        type: String,
        required: true,
        enum: ["Crop Residue", "Shells", "Processed", "Compost", "Industrial"],
    },
    price: {
        type: Number,
        required: true,
    },
    unit: {
        type: String,
        required: true,
        default: 'ton',
    },
    location: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600',
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    sellerName: {
        type: String,
        required: true,
    },
    description: String,
    uses: {
        type: [String],
        default: [],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Product', productSchema);
