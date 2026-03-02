import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Clock, Award, ArrowRight } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8 max-w-2xl">
                        <div className="inline-flex items-center space-x-2 bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Licensed & Certified in Florida</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1]">
                            Learn to Drive <span className="text-brand-blue">Safely and Confidently.</span>
                        </h1>

                        <p className="text-xl text-gray-600 leading-relaxed font-light">
                            Professional Class E Driving Lessons in <span className="font-bold text-gray-900 text-brand-blue">Palm Bay, Florida.</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center bg-brand-yellow text-brand-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-white transition-all shadow-lg hover:shadow-brand-yellow/20 active:scale-95 group border-2 border-brand-yellow"
                            >
                                Book a Lesson
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
                            <div className="flex items-center space-x-3">
                                <Clock className="w-5 h-5 text-brand-yellow" />
                                <span className="text-sm font-medium text-gray-500">Flexible Scheduling</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Award className="w-5 h-5 text-brand-yellow" />
                                <span className="text-sm font-medium text-gray-500">Expert Instructors</span>
                            </div>
                            <div className="flex items-center space-x-3 hidden sm:flex">
                                <ShieldCheck className="w-5 h-5 text-brand-yellow" />
                                <span className="text-sm font-medium text-gray-500">Dual-Control Cars</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white group">
                            {/* I'll use a placeholder or generic design since I can't generate image inside component code easily without URL */}
                            <div className="aspect-[4/5] bg-gradient-to-br from-brand-blue to-blue-900 flex items-center justify-center p-12">
                                <div className="text-center space-y-6">
                                    <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm border border-white/20">
                                        <CarIcon className="w-16 h-16 text-brand-yellow" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-4xl font-black text-white">$50/HR</div>
                                        <div className="text-blue-200 uppercase tracking-widest font-bold text-sm">Best Price in Palm Bay</div>
                                    </div>
                                </div>
                            </div>
                            {/* Overlay tag */}
                            <div className="absolute top-8 right-8 bg-brand-yellow text-brand-blue px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider shadow-xl">
                                Enroll Now
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const CarIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
    </svg>
);
