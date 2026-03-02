import React from 'react';
import { Check, Clock, Car, Shield, User } from 'lucide-react';
import Link from 'next/link';

export const PricingCard = () => {
    const features = [
        { text: "One-on-one training", icon: <User className="w-5 h-5" /> },
        { text: "Car provided", icon: <Car className="w-5 h-5" /> },
        { text: "Flexible schedule", icon: <Clock className="w-5 h-5" /> },
        { text: "Safety guidance", icon: <Shield className="w-5 h-5" /> },
    ];

    return (
        <div className="max-w-xl mx-auto bg-white rounded-[3rem] shadow-soft overflow-hidden border border-gray-50 hover:border-brand-blue/20 transition-all group">
            <div className="p-6 sm:p-8 lg:p-12 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Driving Session</h3>
                <div className="flex items-baseline justify-center gap-1 mb-8">
                    <span className="text-6xl font-black text-brand-blue">$50</span>
                    <span className="text-xl font-medium text-gray-400">/ hour</span>
                </div>

                <div className="space-y-4 mb-10">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3 text-left bg-gray-50 p-4 rounded-2xl group-hover:bg-brand-blue/5 transition-colors">
                            <div className="bg-white p-2 rounded-lg text-brand-blue shadow-sm">
                                {feature.icon}
                            </div>
                            <span className="text-gray-700 font-medium">{feature.text}</span>
                            <Check className="w-5 h-5 ml-auto text-brand-yellow" />
                        </div>
                    ))}
                </div>

                <Link
                    href="/contact"
                    className="block w-full bg-brand-yellow text-brand-blue py-5 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-xl shadow-brand-yellow/10 active:scale-95 border-2 border-brand-yellow"
                >
                    Book Now
                </Link>
            </div>
            <div className="bg-gray-50 py-4 text-center border-t border-gray-100">
                <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">Simple & Transparent</p>
            </div>
        </div>
    );
};
