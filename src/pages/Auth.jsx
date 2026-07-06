
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Lock, User, Eye, EyeOff, Globe, MapPin,
    Mic, ArrowRight, CheckCircle2, Leaf, ShieldCheck,
    ChevronDown, UserSquare2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('Farmer');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const toggleAuth = () => {
        setIsSignIn(!isSignIn);
        setError('');
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const endpoint = isSignIn ? '/api/auth/signin' : '/api/auth/signup';
        const payload = isSignIn ? { email, password } : { name, email, password, role };

        try {
            const response = await fetch(`http://127.0.0.1:5000${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('Success:', data.message);
                navigate('/dashboard');
            } else {
                setError(data.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Cannot connect to the backend server. Make sure it is running on port 5000.');
        } finally {
            setIsLoading(false);
        }
    };

    const inputClasses = "w-full pl-12 pr-4 py-4 bg-white/50 border border-beige/60 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-lg";
    const labelClasses = "block text-sm font-semibold text-accent mb-2 ml-1";

    return (
        <div className="min-h-screen flex bg-cream overflow-hidden font-sans pt-16 md:pt-0">

            {/* 🌾 Left Side — Visual Section */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2000&auto=format&fit=crop"
                        alt="Golden farm field"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-beige/20 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                </motion.div>

                {/* Decorative Pattern Overlay */}
                <div className="absolute inset-0 opacity-10 pointer-events-none z-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

                <div className="relative z-20 w-full flex flex-col justify-end p-20 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="bg-secondary/20 backdrop-blur-md p-3 rounded-2xl inline-block mb-6 border border-white/20">
                            <Leaf className="text-white" size={32} />
                        </div>
                        <h1 className="text-6xl font-extrabold mb-6 leading-tight font-outfit">
                            Turn Farm Waste<br />
                            into <span className="text-secondary italic">Opportunity</span>
                        </h1>
                        <p className="text-2xl text-white/90 max-w-lg mb-8 leading-relaxed font-light">
                            AI-powered insights for smarter, sustainable farming. Join thousands of farmers making a difference.
                        </p>

                        <div className="flex gap-6">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-secondary" />
                                <span className="font-medium">Secure & Private</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="text-secondary" />
                                <span className="font-medium">Multi-language Support</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 🔐 Right Side — Auth Card */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-20 relative bg-[#FAF9F6]">

                {/* Mobile Background Elements */}
                <div className="lg:hidden absolute top-0 left-0 w-full h-64 -z-10">
                    <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=800" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-cream" />
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-lg"
                >
                    {/* Brand Logo for Mobile */}
                    <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
                        <Leaf className="text-primary" size={32} />
                        <span className="text-3xl font-bold font-outfit">AgriWaste <span className="text-primary">AI</span></span>
                    </div>

                    <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-white/50 relative overflow-hidden">

                        {/* Tab Switcher */}
                        <div className="flex p-1.5 bg-beige/30 rounded-2xl mb-10 relative">
                            <motion.div
                                className="absolute top-1.5 bottom-1.5 left-1.5 right-1.5 w-[calc(50%-6px)] bg-white rounded-xl shadow-md z-0"
                                animate={{ x: isSignIn ? 0 : '100%' }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                            <button
                                onClick={() => setIsSignIn(true)}
                                className={`flex-1 py-3 text-center relative z-10 font-bold transition-colors ${isSignIn ? 'text-primary' : 'text-accent/60'}`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setIsSignIn(false)}
                                className={`flex-1 py-3 text-center relative z-10 font-bold transition-colors ${!isSignIn ? 'text-primary' : 'text-accent/60'}`}
                            >
                                Sign Up
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            {isSignIn ? (
                                <motion.div
                                    key="signin"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <h2 className="text-3xl font-bold text-primary mb-2 font-outfit">Welcome Back 👋</h2>
                                    <p className="text-gray-500 mb-8">Ready to transform your harvest?</p>

                                    {error && <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

                                    <form className="space-y-6" onSubmit={handleAuth}>
                                        <div>
                                            <label className={labelClasses}>Email</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={20} />
                                                <input
                                                    type="email"
                                                    placeholder="name@farm.com"
                                                    className={inputClasses}
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between items-center mb-2">
                                                <label className="text-sm font-semibold text-accent ml-1">Password</label>
                                                <button type="button" className="text-xs font-bold text-secondary hover:underline">Forgot Password?</button>
                                            </div>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={20} />
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="••••••••"
                                                    className={inputClasses}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-accent/40"
                                                >
                                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 mb-2">
                                            <input type="checkbox" id="remember" className="w-4 h-4 accent-primary rounded" />
                                            <label htmlFor="remember" className="text-sm text-gray-600 font-medium">Remember me</label>
                                        </div>

                                        <button
                                            disabled={isLoading}
                                            className="w-full bg-gradient-to-r from-primary to-leaf text-white py-4 rounded-2xl font-bold text-xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                        >
                                            {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight size={22} />
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="signup"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <h2 className="text-3xl font-bold text-primary mb-2 font-outfit">Join the Movement 🌱</h2>
                                    <p className="text-gray-500 mb-8">Create an account to start earning today.</p>

                                    {error && <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

                                    <form className="space-y-4" onSubmit={handleAuth}>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className={labelClasses}>Full Name</label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={18} />
                                                    <input
                                                        type="text"
                                                        placeholder="John Doe"
                                                        className={inputClasses}
                                                        value={name}
                                                        onChange={(e) => setName(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelClasses}>Role</label>
                                                <div className="relative">
                                                    <UserSquare2 className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={18} />
                                                    <select
                                                        value={role}
                                                        onChange={(e) => setRole(e.target.value)}
                                                        className={`${inputClasses} appearance-none pr-10`}
                                                    >
                                                        <option value="Farmer">Farmer</option>
                                                        <option value="Buyer">Buyer</option>
                                                        <option value="Student">Student</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-accent/40 pointer-events-none" size={16} />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className={labelClasses}>Email</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={20} />
                                                <input
                                                    type="email"
                                                    placeholder="johndoe@email.com"
                                                    className={inputClasses}
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className={labelClasses}>Password</label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={20} />
                                                <input
                                                    type="password"
                                                    placeholder="••••••••"
                                                    className={inputClasses}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className={labelClasses}>Location</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={18} />
                                                    <input type="text" placeholder="District" className={inputClasses} />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelClasses}>Language</label>
                                                <div className="relative">
                                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/50" size={18} />
                                                    <select className={`${inputClasses} appearance-none pr-10`}>
                                                        <option>English</option>
                                                        <option>Hindi</option>
                                                        <option>Punjabi</option>
                                                        <option>Tamil</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-accent/40 pointer-events-none" size={16} />
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            disabled={isLoading}
                                            className="w-full bg-gradient-to-r from-primary to-leaf text-white py-4 rounded-2xl font-bold text-xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-1 transition-all mt-4 disabled:opacity-50"
                                        >
                                            {isLoading ? 'Creating Account...' : 'Create Account'}
                                        </button>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Divider */}
                        <div className="flex items-center my-8">
                            <div className="flex-1 h-px bg-gray-100" />
                            <span className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">OR</span>
                            <div className="flex-1 h-px bg-gray-100" />
                        </div>

                        {/* Social & Voice Actions */}
                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-600">
                                <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
                                Google
                            </button>
                            <button className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-600 relative group">
                                <Mic size={20} className="text-primary" />
                                Voice
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-accent text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                                    Voice login coming soon
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Footer Below Card */}
                    <div className="mt-12 text-center text-sm text-accent/60 font-medium">
                        <div className="flex justify-center gap-6 mb-2">
                            <button className="hover:text-primary transition-colors">Privacy Policy</button>
                            <button className="hover:text-primary transition-colors">Terms of Use</button>
                        </div>
                        <p>Built for sustainable farming 🌿</p>
                    </div>
                </motion.div>

                {/* Decorative Background Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            </div>
        </div>
    );
};

export default Auth;
