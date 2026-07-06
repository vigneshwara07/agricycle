
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Recycle, TrendingUp, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-medium text-sm mb-6"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Transforming Agriculture Waste into Value
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-[1.1]"
                    >
                        Turn Your <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">Farm Waste</span> into Sustainable <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-600">Profit</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Connect directly with buyers, process organic waste efficiently, and contribute to a greener planet while earning extra income.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link to="/auth" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-green-700 text-white rounded-xl font-semibold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 group">
                            Get Started Now
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                        <button className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200 rounded-xl font-semibold transition-all flex items-center justify-center">
                            Watch Demo
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Background Elements */}
            <div className="absolute top-0 inset-x-0 h-full -z-10 overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-green-100/50 to-emerald-100/30 blur-3xl rounded-full opacity-60" />
                <div className="absolute bottom-0 left-[-10%] w-[40%] h-[60%] bg-gradient-to-tr from-orange-100/40 to-yellow-100/30 blur-3xl rounded-full opacity-60" />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description, color }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
    >
        <div className={`p-4 rounded-xl inline-block mb-6 ${color}`}>
            <Icon className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
);

const Home = () => {
    return (
        <div className="min-h-screen bg-white">
            <Hero />

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Our platform simplifies the entire process of converting agricultural waste into valuable products.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={Leaf}
                            color="bg-green-500"
                            title="Collect & List"
                            description="Simply list your available agricultural waste. Whether it's crop residue, husks, or peelings, there's value in what you discard."
                        />
                        <FeatureCard
                            icon={Recycle}
                            color="bg-orange-500"
                            title="Process & Transform"
                            description="Connect with verified processors who can transform your raw waste into biofuels, fertilizers, or animal feed."
                        />
                        <FeatureCard
                            icon={IndianRupee}
                            color="bg-emerald-600"
                            title="Sell & Earn"
                            description="Market your transformed products to a global audience or sell waste directly to processors for immediate earnings."
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary rounded-3xl p-12 text-white relative overflow-hidden">
                        <div className="relative z-10 grid md:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="text-5xl font-bold mb-2">50K+</div>
                                <div className="text-green-100">Farmers Connected</div>
                            </div>
                            <div>
                                <div className="text-5xl font-bold mb-2">100K</div>
                                <div className="text-green-100">Tons Waste Recycled</div>
                            </div>
                            <div>
                                <div className="text-5xl font-bold mb-2">₹15Cr+</div>
                                <div className="text-green-100">Generated Revenue</div>
                            </div>
                        </div>

                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
