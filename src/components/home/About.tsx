import React from 'react';
import { Target, Heart, GraduationCap } from 'lucide-react';
import Image from 'next/image';

export const About = () => {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Column */}
                    <div className="lg:w-1/2 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm">About Us</h2>
                            <p className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                                Who We Are
                            </p>
                            <p className="text-lg text-gray-600 font-light leading-relaxed">
                                Class E Driving School is a premier provider of professional driving instruction in Palm Bay, Florida.
                                We are dedicated to helping students of all ages master the road and obtain their licenses with confidence.
                            </p>
                        </div>

                        <div className="space-y-8 pt-4">
                            {/* Mission */}
                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-blue/10 p-2 rounded-lg mt-1 shrink-0">
                                    <Target className="w-6 h-6 text-brand-blue" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xl font-bold text-gray-900 leading-none">Our Mission</h4>
                                    <p className="text-gray-500 font-light text-lg">
                                        Developing safe, skilled, and <strong>confident drivers</strong> through personalized instruction.
                                    </p>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-blue/10 p-2 rounded-lg mt-1 shrink-0">
                                    <GraduationCap className="w-6 h-6 text-brand-blue" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xl font-bold text-gray-900 leading-none">Class E Experts</h4>
                                    <p className="text-gray-500 font-light text-lg">
                                        Specialized experience in <strong>Class E driving training</strong>, ensuring you are test-ready.
                                    </p>
                                </div>
                            </div>

                            {/* Instructors */}
                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-blue/10 p-2 rounded-lg mt-1 shrink-0">
                                    <Heart className="w-6 h-6 text-brand-blue" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xl font-bold text-gray-900 leading-none">Friendly & Patient</h4>
                                    <p className="text-gray-500 font-light text-lg">
                                        Our instructors are <strong>patient and friendly</strong>, creating a stress-free learning environment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image Column */}
                    <div className="lg:w-1/2 relative w-full">
                        <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-soft border-8 border-gray-50 aspect-[4/3] w-full bg-gray-100">
                            <Image
                                src="/license-training.jpg"
                                alt="Student with instructor holding certificate by a Class E Driving car"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Decorative background elements */}
                        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-yellow/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute -top-8 -left-8 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
};
