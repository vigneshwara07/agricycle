const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/analysis', require('./routes/analysis'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/recommend', require('./routes/recommend'));
app.use('/api/residues', require('./routes/residues'));

// Basic Route
app.get('/', (req, res) => {
    res.send('Agriwaste to Product API is running...');
});

// MongoDB Connection
// Using 127.0.0.1 instead of localhost for better compatibility
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agriwaste';

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('✅ Successfully connected to MongoDB!');

        let sampleUser;
        // Seed a sample user if collection is empty
        const User = require('./models/User');
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            sampleUser = await User.create({
                name: 'Sample Farmer',
                email: 'farmer@example.com',
                password: 'password123',
                role: 'Farmer'
            });
            console.log('🌱 Sample user created for database visualization.');
        } else {
            sampleUser = await User.findOne({ email: 'farmer@example.com' });
            if (!sampleUser) {
                sampleUser = await User.findOne(); // Fallback to any existing user
            }
        }

        // Seed sample products if collection is empty
        const Product = require('./models/Product');
        const productCount = await Product.countDocuments();
        if (productCount === 0 && sampleUser) {
            console.log('📦 Seeding initial products...');
            const sampleProducts = [
                {
                    title: "Organic Rice Husk",
                    category: "Crop Residue",
                    price: 2500,
                    unit: "ton",
                    location: "Punjab, India",
                    seller: sampleUser._id,
                    sellerName: sampleUser.name,
                    image: "https://images.unsplash.com/photo-1595856449557-f6552084b655?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Dried Coconut Shells",
                    category: "Shells",
                    price: 8500,
                    unit: "ton",
                    location: "Kerala, India",
                    seller: sampleUser._id,
                    sellerName: sampleUser.name,
                    image: "https://images.unsplash.com/photo-1620025700868-b715a28f8ac3?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Wheat Straw Bales",
                    category: "Crop Residue",
                    price: 4500,
                    unit: "ton",
                    location: "Haryana, India",
                    seller: sampleUser._id,
                    sellerName: sampleUser.name,
                    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Sugarcane Bagasse",
                    category: "Processed",
                    price: 3200,
                    unit: "ton",
                    location: "Maharashtra, India",
                    seller: sampleUser._id,
                    sellerName: sampleUser.name,
                    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=600"
                }
            ];
            await Product.insertMany(sampleProducts);
            console.log('✅ Marketplace seeded with sample data.');
        } else if (!sampleUser) {
            console.warn('⚠️ Cannot seed products: No sample user found or created.');
        }

        // Seed sample analysis if collection is empty
        const Analysis = require('./models/Analysis');
        const analysisCount = await Analysis.countDocuments();
        if (analysisCount === 0 && sampleUser) {
            console.log('📊 Seeding initial analyses...');
            const sampleAnalyses = [
                {
                    user: sampleUser._id,
                    wasteType: "Rice Husk",
                    quantity: 2500,
                    unit: "kg",
                    topRecommendation: "Biochar",
                    estimatedProfit: 42000,
                    processingCost: 15000,
                    sustainabilityImpact: {
                        co2Prevented: 1200,
                        wasteDiverted: 4500,
                        energyGenerated: 120
                    }
                }
            ];
            await Analysis.insertMany(sampleAnalyses);
            console.log('✅ Dashboard seeded with analysis data.');
        }

        console.log(`Connected to database at: ${MONGODB_URI}`);
        console.log('---');
        console.log('To connect with MongoDB Compass:');
        console.log(`1. Copy the URI: ${MONGODB_URI}`);
        console.log('2. Open MongoDB Compass and paste the URI to connect.');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Error:', err.message);
    });

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
