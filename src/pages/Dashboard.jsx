import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Leaf, TrendingUp, IndianRupee, Download, Mic, Info, ArrowUpRight, ArrowDownRight,
    Wind, Zap, Droplets, MapPin, Phone, Truck, BarChart3, PieChart, Activity, Recycle, Loader2
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
    LineChart, Line, AreaChart, Area, ComposedChart
} from 'recharts';

// Color Constants
const COLORS = {
    deepGreen: '#2E7D32',
    leafGreen: '#66BB6A',
    earthBrown: '#6D4C41',
    warmBeige: '#F5E6C8',
    softCream: '#F9F9F4',
    textDark: '#1A2F1C',
    textMuted: '#5F6F65'
};

// Mock Data
const profitData = [
    { month: 'Jan', revenue: 4000, cost: 2400 },
    { month: 'Feb', revenue: 3000, cost: 1398 },
    { month: 'Mar', revenue: 2000, cost: 9800 },
    { month: 'Apr', revenue: 2780, cost: 3908 },
    { month: 'May', revenue: 1890, cost: 4800 },
    { month: 'Jun', revenue: 2390, cost: 3800 },
    { month: 'Jul', revenue: 3490, cost: 4300 },
];

const projectionData = [
    { month: 'Aug', profit: 4000 },
    { month: 'Sep', profit: 4500 },
    { month: 'Oct', profit: 5200 },
    { month: 'Nov', profit: 6000 },
    { month: 'Dec', profit: 7500 },
];

const wasteRecommendations = [
    { id: 1, product: 'Biochar', demand: 'High', price: 42, difficulty: 'Medium', sustainability: 95, profit: 'High', best: true },
    { id: 2, product: 'Mushroom Substrate', demand: 'Medium', price: 28, difficulty: 'Low', sustainability: 85, profit: 'Medium', best: false },
    { id: 3, product: 'Biogas (Compressed)', demand: 'High', price: 35, difficulty: 'High', sustainability: 90, profit: 'High', best: false },
    { id: 4, product: 'Organic Compost', demand: 'Medium', price: 15, difficulty: 'Low', sustainability: 80, profit: 'Low', best: false },
];

const nearbyBuyers = [
    { id: 1, name: 'EcoCarbon Solutions', distance: '15 km', price: '₹42/kg', demand: 'High' },
    { id: 2, name: 'GreenFuel Power Plant', distance: '28 km', price: '₹38/kg', demand: 'Medium' },
    { id: 3, name: 'AgroFeed Manufacturers', distance: '12 km', price: '₹35/kg', demand: 'Medium' },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/95 backdrop-blur-sm p-3 border border-stone-200 shadow-lg rounded-lg">
                <p className="font-medium text-stone-800">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color }} className="text-sm">
                        {entry.name}: ₹{entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const Dashboard = () => {
    const [showVoiceTooltip, setShowVoiceTooltip] = useState(false);
    const [analysisData, setAnalysisData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await fetch('http://127.0.0.1:5000/api/analysis');
                if (!response.ok) throw new Error('Data fetch failed');
                const data = await response.json();
                if (data.length > 0) {
                    setAnalysisData(data[0]); // Using the latest analysis for now
                }
            } catch (err) {
                console.error('Error:', err);
                setError('Failed to sync with MongoDB database.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <div className="min-h-screen font-sans" style={{ backgroundColor: COLORS.softCream, color: COLORS.textDark }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-[#2E7D32]">Dashboard Overview</h1>
                        <p className="text-[#5F6F65] mt-1">Welcome back, Farmer Rajesh. Here's your crop waste analysis.</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            className="p-3 bg-white hover:bg-[#F5E6C8] text-[#6D4C41] rounded-full shadow-sm hover:shadow-md transition-all border border-[#F5E6C8] relative group"
                            onMouseEnter={() => setShowVoiceTooltip(true)}
                            onMouseLeave={() => setShowVoiceTooltip(false)}
                        >
                            <Mic size={20} />
                            <AnimatePresence>
                                {showVoiceTooltip && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full right-0 mt-2 w-48 bg-[#6D4C41] text-white text-xs p-2 rounded-lg shadow-xl z-50 text-center"
                                    >
                                        Listen to summary
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#2E7D32] hover:bg-[#1B5E20] text-white rounded-full font-medium shadow-md shadow-[#2E7D32]/20 transition-all">
                            <Download size={18} />
                            <span>Export Report</span>
                        </button>
                    </div>
                </div>

                {/* 1. Top Summary Section */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-stone-100 shadow-sm">
                        <Loader2 className="animate-spin text-primary mb-4" size={48} />
                        <p className="text-gray-500 font-medium font-outfit">Loading your Farm Insights...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {[
                            { label: 'Total Waste Entered', value: `${analysisData?.quantity.toLocaleString() || '2,500'} kg`, icon: Leaf, color: '#2E7D32', subColor: '#E8F5E9' },
                            { label: 'Top Recommendation', value: analysisData?.topRecommendation || 'Biochar', sub: '85% Confidence', icon: Zap, color: '#F9A825', subColor: '#FFFDE7' },
                            { label: 'Estimated Profit', value: `₹${analysisData?.estimatedProfit.toLocaleString() || '42,000'}`, change: '+12%', icon: IndianRupee, color: '#2E7D32', subColor: '#E8F5E9', highlight: true },
                            { label: 'Processing Cost', value: `₹${analysisData?.processingCost.toLocaleString() || '15,000'}`, icon: Activity, color: '#6D4C41', subColor: '#EFEBE9' },
                            { label: 'Net Profit Margin', value: '+38%', change: 'High ROI', icon: TrendingUp, color: '#66BB6A', subColor: '#F1F8E9' }
                        ].map((card, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-xl`} style={{ backgroundColor: card.subColor }}>
                                        <card.icon size={22} style={{ color: card.color }} />
                                    </div>
                                    {card.change && (
                                        <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-green-50 text-green-700">
                                            <ArrowUpRight size={12} />
                                            {card.change}
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm font-medium text-[#5F6F65]">{card.label}</p>
                                <h3 className={`text-2xl font-bold mt-1 ${card.highlight ? 'text-[#2E7D32]' : 'text-gray-900'}`}>{card.value}</h3>
                                {card.sub && <p className="text-xs text-[#6D4C41] mt-2 font-medium">{card.sub}</p>}

                                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#2E7D32]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* 2. Profit Analysis Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-stone-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-[#2E7D32]">Financial Projections</h3>
                                <p className="text-sm text-[#5F6F65]">Revenue vs Cost analysis & profit forecast</p>
                            </div>
                            <div className="flex gap-2 text-sm bg-stone-50 p-1 rounded-lg">
                                <button className="px-3 py-1 bg-white shadow-sm rounded-md text-[#2E7D32] font-medium">Monthly</button>
                                <button className="px-3 py-1 text-[#5F6F65] hover:text-[#2E7D32]">Quarterly</button>
                            </div>
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={profitData.concat(projectionData.map(d => ({ ...d, projection: d.profit })))}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5F6F65' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5F6F65' }} />
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Bar dataKey="revenue" name="Revenue" fill="#66BB6A" radius={[4, 4, 0, 0]} barSize={20} />
                                    <Bar dataKey="cost" name="Cost" fill="#6D4C41" radius={[4, 4, 0, 0]} barSize={20} />
                                    <Line type="monotone" dataKey="projection" name="Profit Projection" stroke="#2E7D32" strokeWidth={3} dot={{ r: 4, fill: '#2E7D32', strokeWidth: 2, stroke: '#fff' }} connectNulls />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-6 p-4 bg-[#F1F8E9] rounded-xl flex items-start gap-3 border border-[#DCEDC8]">
                            <Info className="text-[#2E7D32] mt-0.5 flex-shrink-0" size={18} />
                            <p className="text-sm text-[#33691E]">
                                <span className="font-semibold">Analysis Insight:</span> Based on current market trends, converting to <span className="font-bold underline">Biochar</span> offers the highest ROI with a projected break-even point in month 3.
                            </p>
                        </div>
                    </div>

                    {/* 6. Waste Forecast Section (Moved up to align with grid) */}
                    <div className="bg-[#6D4C41] text-[#F5E6C8] p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-lg">
                        {/* Texture Overlay */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F5E6C8' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-6 opacity-90">
                                <BarChart3 size={20} />
                                <h3 className="font-semibold tracking-wide uppercase text-sm">Seasonal Forecast</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-[#D7CCC8] text-sm mb-1">Expected Waste Next Season</p>
                                    <div className="flex items-end gap-2">
                                        <span className="text-4xl font-bold text-white">3.2 Tons</span>
                                        <span className="text-green-300 text-sm mb-1.5 flex items-center">
                                            <ArrowUpRight size={14} /> +15%
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[#D7CCC8] text-sm mb-1">Market Price Trend</p>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                                            <div className="h-full bg-[#66BB6A] w-[70%]" />
                                        </div>
                                        <span className="text-sm font-medium text-white">High</span>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-medium uppercase tracking-wider text-[#D7CCC8]">Risk Assessment</span>
                                        <span className="bg-green-500/20 text-green-200 text-xs px-2 py-0.5 rounded-full border border-green-500/30">Low Risk</span>
                                    </div>
                                    <p className="text-xs leading-relaxed opacity-80">
                                        Stable demand for organic fertilizers expected. Favorable weather patterns suggest high quality residue.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mt-6 pt-6 border-t border-white/10">
                            <button className="w-full py-3 bg-[#F5E6C8] hover:bg-white text-[#5D4037] font-bold rounded-xl transition-colors shadow-lg">
                                View Detailed Report
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Waste-to-Product Recommendation Table */}
                <div className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-stone-100">
                        <h3 className="text-xl font-bold text-[#2E7D32]">Recommended Transformation Products</h3>
                        <p className="text-sm text-[#5F6F65]">AI-ranked options based on your specific waste composition.</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F9F9F4] text-[#6D4C41] text-xs uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Recommended Product</th>
                                    <th className="p-4 font-semibold">Market Demand</th>
                                    <th className="p-4 font-semibold">Est. Price (₹/kg)</th>
                                    <th className="p-4 font-semibold">Difficulty</th>
                                    <th className="p-4 font-semibold">Sustainability Score</th>
                                    <th className="p-4 font-semibold">Profit Potential</th>
                                    <th className="p-4 font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                                {wasteRecommendations.map((item) => (
                                    <tr
                                        key={item.id}
                                        className={`group transition-colors hover:bg-[#F1F8E9] ${item.best ? 'bg-[#F1F8E9]/50' : ''}`}
                                    >
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                {item.best && <div className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />}
                                                <span className={`font-semibold ${item.best ? 'text-[#2E7D32]' : 'text-gray-900'}`}>{item.product}</span>
                                                {item.best && (
                                                    <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-[#E8F5E9] text-[#2E7D32] rounded-full border border-[#C8E6C9]">
                                                        Best Match
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.demand === 'High' ? 'bg-green-100 text-green-800' :
                                                item.demand === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-600'
                                                }`}>
                                                {item.demand}
                                            </span>
                                        </td>
                                        <td className="p-4 font-medium text-gray-700">₹{item.price}</td>
                                        <td className="p-4 text-sm text-gray-600">{item.difficulty}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-stone-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-[#66BB6A]"
                                                        style={{ width: `${item.sustainability}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs font-medium text-[#2E7D32]">{item.sustainability}/100</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`font-semibold ${item.profit === 'High' ? 'text-[#2E7D32]' : 'text-[#6D4C41]'
                                                }`}>
                                                {item.profit}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button className="text-xs font-medium text-[#2E7D32] hover:text-[#1B5E20] hover:underline cursor-pointer">
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 4. Nearby Buyers Section */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xl font-bold text-[#2E7D32] mb-4">Verified Nearby Buyers</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {nearbyBuyers.map((buyer, idx) => (
                                <motion.div
                                    key={buyer.id}
                                    whileHover={{ y: -3 }}
                                    className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm flex flex-col justify-between"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-[#F5E6C8] flex items-center justify-center text-[#6D4C41]">
                                                <Truck size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900">{buyer.name}</h4>
                                                <div className="flex items-center gap-1 text-xs text-[#5F6F65]">
                                                    <MapPin size={12} />
                                                    {buyer.distance} away
                                                </div>
                                            </div>
                                        </div>
                                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${buyer.demand === 'High' ? 'bg-[#2E7D32] text-white' : 'bg-[#C8E6C9] text-[#2E7D32]'
                                            }`}>
                                            {buyer.demand} Demand
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between mt-2 pt-4 border-t border-stone-50">
                                        <div>
                                            <span className="text-xs text-stone-500 uppercase">Buying Price</span>
                                            <p className="text-lg font-bold text-[#2E7D32]">{buyer.price}</p>
                                        </div>
                                        <button className="bg-[#6D4C41] hover:bg-[#5D4037] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                            <Phone size={14} /> Contact
                                        </button>
                                    </div>
                                </motion.div>
                            ))}

                            <div className="bg-[#F9F9F4] p-5 rounded-2xl border border-dashed border-[#6D4C41]/30 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#F0F4C3] transition-colors group">
                                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-[#2E7D32] shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                    <ArrowUpRight size={24} />
                                </div>
                                <h4 className="font-bold text-[#6D4C41]">View All 12 Buyers</h4>
                                <p className="text-xs text-[#5F6F65] mt-1">Search by region or detailed requirements</p>
                            </div>
                        </div>
                    </div>

                    {/* 5. Sustainability Impact Section */}
                    <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm">
                        <h3 className="text-xl font-bold text-[#2E7D32] mb-6">Your Environmental Impact</h3>

                        <div className="space-y-6">
                            {[
                                { label: 'CO₂ Emissions Prevented', value: `${analysisData?.sustainabilityImpact.co2Prevented || '1.2'} Tons`, icon: Wind, color: '#66BB6A', sub: 'Equivalent to planting 50 trees' },
                                { label: 'Waste Diverted', value: `${analysisData?.sustainabilityImpact.wasteDiverted || '450'} kg`, icon: Recycle, color: '#8D6E63', sub: 'From landfill & burning' },
                                { label: 'Renewable Energy', value: `${analysisData?.sustainabilityImpact.energyGenerated || '120'} kWh`, icon: Zap, color: '#FFB74D', sub: 'Generated via biogas' },
                                { label: 'Farmer Income', value: '+24%', icon: TrendingUp, color: '#2E7D32', sub: 'Increase vs traditional methods' }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0">
                                        {/* Progress Circle SVG */}
                                        <div className="relative h-12 w-12 flex items-center justify-center">
                                            <svg className="w-12 h-12 transform -rotate-90">
                                                <circle
                                                    cx="24"
                                                    cy="24"
                                                    r="20"
                                                    stroke="#F5F5F5"
                                                    strokeWidth="4"
                                                    fill="transparent"
                                                />
                                                <circle
                                                    cx="24"
                                                    cy="24"
                                                    r="20"
                                                    stroke={item.color}
                                                    strokeWidth="4"
                                                    fill="transparent"
                                                    strokeDasharray={125}
                                                    strokeDashoffset={125 - (125 * 0.75)}
                                                    className="transition-all duration-1000 ease-out"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <item.icon size={16} color={item.color} />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">{item.value}</h4>
                                        <p className="text-xs font-medium text-[#5F6F65] uppercase tracking-wide">{item.label}</p>
                                        <p className="text-xs text-stone-400 mt-0.5">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-4 bg-[#E8F5E9] rounded-xl text-center">
                            <p className="text-[#2E7D32] text-sm font-bold flex items-center justify-center gap-2">
                                <Leaf size={16} fill="currentColor" />
                                You are a Platinum Eco-Contributor!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
