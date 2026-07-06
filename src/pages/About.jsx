
import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe, Target, Sprout, BarChart3, Users, Rocket, Quote, ArrowRight, CheckCircle2 } from 'lucide-react';

const About = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-cream min-h-screen text-gray-800 font-sans selection:bg-secondary/30 overflow-hidden">

            {/* 1️⃣ Hero Section — Our Mission */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Parallax Background */}
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"
                        alt="Golden farm field"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-beige/40 to-cream" />
                </motion.div>

                {/* Grain Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />

                <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight"
                    >
                        Empowering Farmers.<br />
                        Eliminating Waste.<br />
                        <span className="text-secondary italic">Creating Value.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-accent/90 max-w-3xl mx-auto mb-10"
                    >
                        AgriWaste AI transforms agricultural waste into economic opportunities using artificial intelligence and sustainability-driven innovation.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all flex items-center gap-2 mx-auto">
                            Explore Our Vision <ArrowRight size={20} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* 2️⃣ Our Story Section */}
            <section className="py-24 px-6 md:px-12 bg-cream relative">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeIn}>
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Journey</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            From Field Waste to Green Wealth
                        </h2>
                        <div className="space-y-6 text-lg text-gray-700">
                            <p>
                                Every year, millions of tons of agricultural waste are burned or left to rot, causing massive CO₂ emissions and financial loss for farmers who are already struggling.
                            </p>
                            <p>
                                The sight of "choking smoke" from stubble burning was our wake-up call. We saw a broken system where potential resources were treated as liabilities.
                            </p>
                            <p className="font-semibold text-accent italic">
                                Inspo: "What if waste was just a resource in the wrong place?"
                            </p>
                            <p>
                                AgriWaste AI was born from student-driven innovation, merging deep neural networks with deep-rooted love for our land. We build technology that doesn't just predict—it empowers.
                            </p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-beige/50 rounded-[2rem] -rotate-2" />
                        <img
                            src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1200&auto=format&fit=crop"
                            alt="Crop residue"
                            className="relative rounded-2xl shadow-2xl z-10 w-full h-[500px] object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* 3️⃣ Our Vision & Mission */}
            <section className="py-24 bg-beige/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            {...fadeIn}
                            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-primary/5 group hover:bg-primary transition-all duration-500"
                        >
                            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
                                <Globe className="text-primary group-hover:text-white" size={32} />
                            </div>
                            <h3 className="text-3xl font-bold text-primary mb-4 group-hover:text-white">Our Vision</h3>
                            <p className="text-xl text-gray-600 group-hover:text-white/90 leading-relaxed font-outfit">
                                To create a world where agricultural waste becomes a valuable resource, improving farmer income and protecting the planet for generations to come.
                            </p>
                        </motion.div>

                        <motion.div
                            {...fadeIn}
                            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-primary/5 group hover:bg-secondary transition-all duration-500"
                        >
                            <div className="bg-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
                                <Leaf className="text-secondary group-hover:text-white" size={32} />
                            </div>
                            <h3 className="text-3xl font-bold text-secondary mb-4 group-hover:text-white font-outfit">Our Mission</h3>
                            <p className="text-xl text-gray-600 group-hover:text-white/90 leading-relaxed font-outfit">
                                To provide AI-powered insights that help farmers convert waste into profitable, eco-friendly products, bridging the gap between technology and the soil.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 4️⃣ What Makes Us Different */}
            <section className="py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Why AgriWaste AI?</h2>
                        <p className="text-xl text-accent/80">Innovation rooted in impact.</p>
                    </div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: <Target />, title: "AI-Powered Waste Analysis", desc: "Precision identification of waste types and chemical potential." },
                            { icon: <BarChart3 />, title: "Profit Prediction Engine", desc: "Real-time market data to forecast product demand and value." },
                            { icon: <Users />, title: "Farmer-Friendly Design", desc: "Intuitive interfaces designed specifically for rural accessibility." },
                            { icon: <Sprout />, title: "Sustainability Focus", desc: "Drastic reduction in carbon footprint through circular practices." },
                            { icon: <Globe />, title: "Local Market Insights", desc: "Connecting farmers directly to local buyers and industries." },
                            { icon: <Rocket />, title: "Next-Gen Scalability", desc: "Built to expand from local farms to global agricultural systems." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                variants={item}
                                className="bg-white border border-beige p-8 rounded-3xl hover:shadow-2xl transition-all hover:-translate-y-2 group"
                            >
                                <div className="text-secondary mb-4 group-hover:scale-110 transition-transform">
                                    {React.cloneElement(feature.icon, { size: 40 })}
                                </div>
                                <h4 className="text-xl font-bold text-primary mb-2">{feature.title}</h4>
                                <p className="text-gray-600">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 5️⃣ Impact Section */}
            <section className="py-24 bg-primary text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10">
                    <Leaf size={400} />
                </div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Growing Impact</h2>
                        <p className="text-white/80 text-xl">Numbers that validate our commitment to the Earth.</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { label: "Waste Reduced", value: "500+", unit: "Tons", icon: <CheckCircle2 /> },
                            { label: "CO₂ Prevention", value: "1.2k", unit: "kg", icon: <Globe /> },
                            { label: "Income Boost", value: "40%", unit: "Avg", icon: <BarChart3 /> },
                            { label: "Products Gen", value: "15+", unit: "Types", icon: <Sprout /> }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                {...fadeIn}
                                className="text-center p-8 bg-white/10 backdrop-blur-md rounded-3xl"
                            >
                                <div className="flex justify-center mb-4 text-secondary">
                                    {React.cloneElement(stat.icon, { size: 32 })}
                                </div>
                                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                                <div className="text-lg font-medium text-white/70 uppercase tracking-widest">{stat.label}</div>
                                <div className="text-sm text-secondary font-bold mt-1">{stat.unit}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6️⃣ Team Section */}
            <section className="py-24 px-6 md:px-12 bg-cream">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-16">The Minds Behind AgriWaste</h2>
                    <div className="flex justify-center">
                        <motion.div
                            {...fadeIn}
                            className="max-w-md bg-white p-8 rounded-[3rem] shadow-xl border border-beige group"
                        >
                            <div className="relative mb-6 overflow-hidden rounded-[2rem]">
                                <img
                                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format"
                                    alt="Founder"
                                    className="w-full h-[300px] object-cover group-hover:scale-110 transition-duration-500"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-primary">Pratik Singh</h3>
                            <p className="text-secondary font-semibold mb-4">Founder & Lead Innovator</p>
                            <p className="text-gray-600 mb-6 italic">
                                "Driven by the passion to use Artificial Intelligence for real-world sustainability and rural empowerment."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 7️⃣ Why It Matters */}
            <section className="py-24 px-6 md:px-12 bg-accent text-white relative">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="mb-12 inline-block"
                    >
                        <Quote size={64} className="text-secondary/40" />
                    </motion.div>
                    <motion.h2
                        {...fadeIn}
                        className="text-3xl md:text-5xl font-bold mb-10 leading-relaxed italic font-outfit"
                    >
                        “Waste is not waste until we waste it.”
                    </motion.h2>
                    <motion.div
                        {...fadeIn}
                        className="space-y-6 text-xl text-white/80 leading-relaxed"
                    >
                        <p>
                            The stubble burning crisis isn't just an environmental issue; it's a symptom of a systemic gap. Farmers don't burn waste because they want to; they do it because they lack better alternatives.
                        </p>
                        <p>
                            AgriWaste AI provides that alternative. By turning a liability into a profitable asset, we solve the rural income struggle while tackling the global climate crisis.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 8️⃣ Future Roadmap */}
            <section className="py-24 px-6 md:px-12 bg-beige/20">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">The Road Ahead</h2>
                        <p className="text-xl text-accent/80">Our vision for the coming seasons.</p>
                    </div>
                    <div className="space-y-12">
                        {[
                            { year: "Phase 1", title: "Regional Language Support", desc: "Making AI accessible in local dialects for every farmer." },
                            { year: "Phase 2", title: "Farmer Marketplace Integration", desc: "A seamless platform to trade waste-based raw materials." },
                            { year: "Phase 3", title: "Mobile App Launch", desc: "Putting our analysis tools directly into farmers' pockets." },
                            { year: "Phase 4", title: "Smart Agri Analytics", desc: "Predicting crop health and waste potential months in advance." }
                        ].map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex gap-8 group"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-lg mb-2 shadow-lg group-hover:scale-110 transition-transform">
                                        {idx + 1}
                                    </div>
                                    <div className="w-1 h-full bg-secondary/20 rounded-full" />
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-md flex-grow mb-8 border border-primary/5">
                                    <span className="text-secondary font-bold text-sm block mb-1 uppercase tracking-tighter">{step.year}</span>
                                    <h4 className="text-2xl font-bold text-primary mb-2">{step.title}</h4>
                                    <p className="text-gray-600 text-lg">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9️⃣ Closing Section */}
            <section className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1511497584788-8767fe7d9d5d?q=80&w=2000&auto=format&fit=crop"
                        alt="Nature backdrop"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm" />
                </div>
                <div className="relative z-10 px-6 max-w-4xl mx-auto">
                    <motion.h2
                        {...fadeIn}
                        className="text-4xl md:text-6xl font-bold text-white mb-8"
                    >
                        Building a Greener Future,<br />
                        <span className="text-secondary italic">One Farm at a Time.</span>
                    </motion.h2>
                    <motion.div {...fadeIn}>
                        <button className="bg-secondary hover:bg-white hover:text-secondary text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl transition-all flex items-center gap-3 mx-auto">
                            Join the Movement <Leaf />
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
