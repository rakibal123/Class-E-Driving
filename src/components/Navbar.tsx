"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, Car } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="bg-brand-blue p-2 rounded-lg group-hover:bg-brand-yellow transition-colors duration-300">
                            <Car className="w-6 h-6 text-white group-hover:text-brand-blue" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-brand-blue sm:text-2xl leading-none">Class E</span>
                            <span className="text-sm font-bold text-brand-blue tracking-tight uppercase">Driving School</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-brand-blue font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+13213650225"
                            className="inline-flex items-center bg-brand-yellow text-brand-blue px-5 py-2.5 rounded-full font-bold hover:bg-white transition-all shadow-md hover:shadow-lg active:scale-95 border border-brand-yellow"
                        >
                            <Phone className="w-4 h-4 mr-2" />
                            +1 321-365-0225
                        </a>
                    </div>

                    {/* Mobile Menu Button / Call Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <a
                            href="tel:+13213650225"
                            className="bg-brand-yellow text-brand-blue p-2.5 rounded-full shadow-md active:scale-95 border border-brand-yellow"
                        >
                            <Phone className="w-5 h-5" />
                        </a>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-brand-blue p-2 focus:outline-none"
                        >
                            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-4 text-base font-medium text-gray-600 hover:text-brand-blue hover:bg-gray-50 rounded-xl"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+13213650225"
                            className="flex items-center justify-center bg-brand-blue text-white px-5 py-4 rounded-xl font-bold shadow-md"
                        >
                            <Phone className="w-5 h-5 mr-2" />
                            Call Now: 321-365-0225
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};
