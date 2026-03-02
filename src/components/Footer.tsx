import React from 'react';
import { Phone, Mail, MapPin, Car } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="bg-brand-blue p-2 rounded-lg">
                                <Car className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-tight">Class E</span>
                                <span className="text-xs font-medium text-gray-400">DRIVING SCHOOL</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 leading-relaxed font-light">
                            Professional driving instruction in Palm Bay, Florida.
                            Empowering new drivers with confidence and safety skills.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-brand-yellow">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
                            <li><Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-brand-yellow">Get In Touch</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-400">
                                <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                                <span>Palm Bay, FL 32905<br />United States</span>
                            </li>
                            <li>
                                <a href="tel:+13213650225" className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                                    <Phone className="w-5 h-5 text-brand-blue shrink-0 group-hover:scale-110 transition-transform" />
                                    <span>+1 321-365-0225</span>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:4uclassedrivingschool@gmail.com" className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                                    <Mail className="w-5 h-5 text-brand-blue shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="break-all">4uclassedrivingschool@gmail.com</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Pricing Highlight */}
                    <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700 shadow-soft">
                        <h4 className="text-lg font-bold mb-2 text-white">Affordable Lessons</h4>
                        <div className="flex items-baseline space-x-1 mb-4">
                            <span className="text-3xl font-bold text-brand-yellow">$50</span>
                            <span className="text-gray-400">/ hour</span>
                        </div>
                        <Link
                            href="/contact"
                            className="block text-center bg-brand-yellow hover:bg-white text-brand-blue font-bold py-3 rounded-xl transition-all active:scale-95 border-2 border-brand-yellow"
                        >
                            Book a Lesson
                        </Link>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Class E Driving School. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
