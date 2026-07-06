
import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Loader2, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product, onViewDetails }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 group"
    >
        <div className="relative h-48 overflow-hidden">
            <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary uppercase tracking-wide">
                {product.category}
            </div>
        </div>

        <div className="p-5">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">{product.title}</h3>
                <span className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                    <MapPin size={12} className="mr-1" /> {product.location}
                </span>
            </div>

            <p className="text-sm text-gray-500 mb-4">Sold by <span className="font-medium text-gray-700">{product.seller}</span></p>

            <div className="flex items-center justify-between mt-4 border-t border-gray-100 pt-4">
                <div>
                    <span className="text-2xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="text-sm text-gray-400">/{product.unit}</span>
                </div>
                <button 
                    onClick={() => onViewDetails(product)}
                    className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-primary transition-colors">
                    View Details
                </button>
            </div>
        </div>
    </motion.div>
);

const Marketplace = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // List Your Waste State
    const [showListForm, setShowListForm] = useState(false);
    const [formData, setFormData] = useState({ wasteType: '', quantity: '' });
    const [formError, setFormError] = useState('');
    const [recommendations, setRecommendations] = useState([]);
    const [isRecommending, setIsRecommending] = useState(false);

    // View Details State
    const [showDetails, setShowDetails] = useState(false);
    const [selectedResidue, setSelectedResidue] = useState(null);
    const [isFetchingDetails, setIsFetchingDetails] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://127.0.0.1:5000/api/products');
                if (!response.ok) throw new Error('Failed to fetch products');
                const data = await response.json();
                setProducts(data);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Could not connect to the database. Make sure the backend is running.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleListSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setRecommendations([]);

        if (!formData.wasteType.trim() || !formData.quantity) {
            setFormError('Please fill in all fields.');
            return;
        }

        setIsRecommending(true);
        try {
            const res = await fetch('http://127.0.0.1:5000/api/recommend', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!res.ok) throw new Error('Failed to fetch recommendations');
            const data = await res.json();
            setRecommendations(data.recommendations || []);
        } catch (err) {
            setFormError('Error connecting to recommendation service.');
        } finally {
            setIsRecommending(false);
        }
    };

    const handleViewDetails = async (product) => {
        setShowDetails(true);
        setIsFetchingDetails(true);
        setSelectedResidue(null);
        try {
            const res = await fetch(`http://127.0.0.1:5000/api/residues/${product._id}`);
            if (!res.ok) throw new Error('Failed to fetch details');
            const data = await res.json();
            setSelectedResidue(data);
        } catch (err) {
            console.error(err);
            // Fallback for demo
            setSelectedResidue({
                name: product.title || product.name,
                quantity: 1000,
                price: product.price,
                description: product.description || 'No detailed description available.',
                uses: ['Compost', 'Bioenergy', 'Animal Feed'],
                environmentalBenefits: 'Reduces carbon footprint.'
            });
        } finally {
            setIsFetchingDetails(false);
        }
    };

    const categories = ["All", "Crop Residue", "Shells", "Processed", "Compost"];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Agri-Waste Marketplace</h1>
                        <p className="text-gray-500 mt-2">Discover and trade organic agricultural waste for processing and recycling.</p>
                    </div>

                    <button 
                        onClick={() => setShowListForm(true)}
                        className="bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:bg-green-700 transition-colors">
                        + List Your Waste
                    </button>
                </div>

                {/* Filters and Search */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-8 sticky top-20 z-30">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat
                                    ? 'bg-primary/10 text-primary border-primary/20 border'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <button className="p-2.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 md:block hidden">
                        <Filter size={20} />
                    </button>
                </div>

                {/* Product Grid */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="animate-spin text-primary mb-4" size={48} />
                        <p className="text-gray-500 font-medium tracking-wide">Connecting to Database...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 text-red-500 bg-red-50 rounded-2xl border border-red-100 p-8">
                        <p className="text-xl font-bold mb-2">Error Connecting to MongoDB</p>
                        <p>{error}</p>
                    </div>
                ) : filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product._id || product.id} product={product} onViewDetails={handleViewDetails} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="bg-gray-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-gray-400" size={32} />
                        </div>
                        <h3 className="text-xl font-medium text-gray-900">No products found</h3>
                        <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>

            {/* List Your Waste Modal */}
            <AnimatePresence>
                {showListForm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <div className="p-6 flex justify-between items-center border-b border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900">List Your Waste</h2>
                                <button onClick={() => setShowListForm(false)} className="text-gray-400 hover:text-gray-600">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto">
                                <form onSubmit={handleListSubmit} className="space-y-4 mb-8">
                                    {formError && (
                                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{formError}</div>
                                    )}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Waste Type</label>
                                        <input
                                            type="text"
                                            value={formData.wasteType}
                                            onChange={(e) => setFormData({...formData, wasteType: e.target.value})}
                                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            placeholder="e.g., Rice Husk, Sugarcane Bagasse"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (kg)</label>
                                        <input
                                            type="number"
                                            value={formData.quantity}
                                            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            placeholder="e.g., 500"
                                        />
                                    </div>
                                    <button 
                                        type="submit" 
                                        disabled={isRecommending}
                                        className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
                                    >
                                        {isRecommending ? <Loader2 className="animate-spin" size={20} /> : <Leaf size={20} />}
                                        Get Recommendations
                                    </button>
                                </form>

                                {recommendations.length > 0 && (
                                    <div className="space-y-4 border-t border-gray-100 pt-6">
                                        <h3 className="text-lg font-bold text-gray-900">Recommended Products</h3>
                                        <div className="space-y-3">
                                            {recommendations.map((rec, idx) => (
                                                <div key={idx} className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h4 className="font-bold text-primary">{rec.name}</h4>
                                                        <span className="font-semibold text-gray-900">₹{rec.price}/kg</span>
                                                    </div>
                                                    <p className="text-sm text-gray-600">{rec.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* View Details Modal */}
            <AnimatePresence>
                {showDetails && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="p-6 flex justify-between items-center border-b border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900">Residue Details</h2>
                                <button onClick={() => setShowDetails(false)} className="text-gray-400 hover:text-gray-600">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6">
                                {isFetchingDetails ? (
                                    <div className="flex justify-center py-10">
                                        <Loader2 className="animate-spin text-primary" size={32} />
                                    </div>
                                ) : selectedResidue ? (
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900">{selectedResidue.name}</h3>
                                            <div className="flex gap-4 mt-2">
                                                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-700">
                                                    <strong>Quantity:</strong> {selectedResidue.quantity} kg
                                                </span>
                                                <span className="text-sm bg-green-100 px-3 py-1 rounded-full text-green-800">
                                                    <strong>Price:</strong> ₹{selectedResidue.price}/kg
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-gray-600">{selectedResidue.description}</p>
                                        
                                        {selectedResidue.uses && selectedResidue.uses.length > 0 && (
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-2">Common Uses / Products</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedResidue.uses.map((use, idx) => (
                                                        <span key={idx} className="bg-primary/10 text-primary px-3 py-1 text-sm rounded-lg">
                                                            {use}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {selectedResidue.environmentalBenefits && (
                                            <div className="bg-green-50 p-4 rounded-xl mt-4">
                                                <h4 className="font-semibold text-green-800 mb-1 flex items-center gap-2">
                                                    <Leaf size={16} /> Environmental Benefits
                                                </h4>
                                                <p className="text-sm text-green-700">{selectedResidue.environmentalBenefits}</p>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-500 py-10">Failed to load details.</p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default Marketplace;
