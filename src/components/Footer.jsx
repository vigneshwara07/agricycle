
import { Leaf, Twitter, Facebook, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Leaf className="h-6 w-6 text-green-400" />
                            </div>
                            <span className="font-bold text-xl text-white tracking-tight">Eco<span className="text-green-400">Cycle</span></span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Empowering farmers and businesses to transform agricultural waste into sustainable resources. Join the circular economy revolution today.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/5 hover:bg-green-500 hover:text-white p-2 text-gray-400 rounded-full transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="bg-white/5 hover:bg-green-500 hover:text-white p-2 text-gray-400 rounded-full transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="bg-white/5 hover:bg-green-500 hover:text-white p-2 text-gray-400 rounded-full transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="bg-white/5 hover:bg-green-500 hover:text-white p-2 text-gray-400 rounded-full transition-all">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-green-300">Platform</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
                            <li><Link to="/dashboard" className="hover:text-white transition-colors">Supplier Dashboard</Link></li>
                            <li><Link to="/logistics" className="hover:text-white transition-colors">Logistics Services</Link></li>
                            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-green-300">Resources</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/blog" className="hover:text-white transition-colors">Sustainability Blog</Link></li>
                            <li><Link to="/guides" className="hover:text-white transition-colors">Processing Guides</Link></li>
                            <li><Link to="/case-studies" className="hover:text-white transition-colors">Success Stories</Link></li>
                            <li><Link to="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-green-300">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 flex-shrink-0 text-green-500" size={18} />
                                <span>123 Green Valley Road,<br />AgriTech Park, CA 94043</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="flex-shrink-0 text-green-500" size={18} />
                                <span>support@ecocycle.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2024 EcoCycle Inc. All rights reserved.</p>
                    <div className="flex gap-8 text-sm text-gray-500">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
