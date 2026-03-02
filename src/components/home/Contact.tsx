"use client";

import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-gray-50 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-white rounded-[3rem] shadow-soft overflow-hidden flex flex-col lg:flex-row border border-gray-50">
                    {/* Contact Info Sidebar (Now on Left) */}
                    <div className="lg:w-2/5 bg-brand-blue p-6 sm:p-8 lg:p-16 text-white flex flex-col justify-between space-y-12">
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold">Contact Details</h3>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white/10 p-3 rounded-xl">
                                        <MapPin className="w-6 h-6 text-brand-yellow" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm text-blue-200 font-medium">Location</p>
                                        <p className="text-lg font-bold">Palm Bay, FL 32905<br />United States</p>
                                    </div>
                                </div>

                                <a href="tel:+13213650225" className="flex items-start space-x-4 group">
                                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-brand-yellow group-hover:text-brand-blue transition-colors">
                                        <Phone className="w-6 h-6 text-brand-yellow group-hover:text-brand-blue transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm text-blue-200 font-medium">Call/Text Us</p>
                                        <p className="text-xl font-bold">+1 321-365-0225</p>
                                    </div>
                                </a>

                                <a href="mailto:4uclassedrivingschool@gmail.com" className="flex items-start space-x-4 group">
                                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-brand-yellow group-hover:text-brand-blue transition-colors">
                                        <Mail className="w-6 h-6 text-brand-yellow group-hover:text-brand-blue transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm text-blue-200 font-medium">Email Us</p>
                                        <p className="text-lg font-bold break-all">4uclassedrivingschool@gmail.com</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="bg-white/10 rounded-3xl p-6 border border-white/5 backdrop-blur-sm">
                            <p className="text-blue-100 text-sm font-light leading-relaxed">
                                Our instructors are on the road teaching most of the day.
                                If we don&apos;t pick up, please leave a voicemail or text us!
                            </p>
                        </div>
                    </div>

                    {/* Contact Form Area (Now on Right) */}
                    <div className="lg:w-3/5 p-6 sm:p-8 lg:p-16 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm">Send a Message</h2>
                            <p className="text-4xl font-black text-gray-900">
                                Get in Touch <br />
                                <span className="text-brand-blue">with Us.</span>
                            </p>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-colors"
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-colors"
                                />
                            </div>
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-colors"
                            />
                            <textarea
                                placeholder="Message"
                                rows={4}
                                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-colors"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full bg-brand-yellow text-brand-blue font-bold py-5 rounded-2xl shadow-lg hover:bg-white transition-all active:scale-[0.98] flex items-center justify-center space-x-2 border-2 border-brand-yellow"
                            >
                                <span>Submit</span>
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
        </section>
    );
};
