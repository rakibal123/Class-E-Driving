import React from 'react';
import { CheckCircle2, Star, Shield, Users } from 'lucide-react';

const services = [
    {
        title: "Beginner Driving Lessons",
        description: "Comprehensive training for first-time drivers. Master the basics of vehicle control and Florida traffic laws.",
        icon: <Star className="w-8 h-8 text-brand-yellow" />,
    },
    {
        title: "Road Test Preparation",
        description: "Expert coaching specifically designed to help you pass the Florida Class E road test with confidence.",
        icon: <CheckCircle2 className="w-8 h-8 text-brand-yellow" />,
    },
    {
        title: "Defensive Driving",
        description: "Advanced techniques to anticipate hazards and avoid accidents, making you a safer driver for life.",
        icon: <Shield className="w-8 h-8 text-brand-yellow" />,
    },
    {
        title: "Adult Driving Training",
        description: "Tailored lessons for adults of all ages. Whether you're a new learner or brushing up on your skills.",
        icon: <Users className="w-8 h-8 text-brand-yellow" />,
    },
];

export const Services = () => {
    return (
        <section id="services" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                    <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm">Our Services</h2>
                    <p className="text-4xl lg:text-5xl font-black text-gray-900">
                        Expert Instruction. <br />
                        <span className="text-brand-blue">Simple Pricing.</span>
                    </p>
                    <p className="text-lg text-gray-600 font-light">
                        We believe quality driving education should be accessible to everyone in Palm Bay.
                        No hidden fees, just professional coaching.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {services.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl border border-gray-50 shadow-soft hover:border-brand-blue/20 hover:-translate-y-1 transition-all group"
                        >
                            <div className="mb-6 p-3 bg-brand-blue/5 rounded-2xl w-fit group-hover:bg-brand-blue group-hover:text-white transition-colors">
                                {React.cloneElement(item.icon, { className: 'w-8 h-8 group-hover:text-brand-yellow transition-colors' })}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-500 font-light leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Pricing Card */}
                <div className="max-w-4xl mx-auto bg-brand-blue rounded-[3rem] p-1 lg:p-2 shadow-soft overflow-hidden">
                    <div className="bg-brand-blue text-white rounded-[2.5rem] p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
                        <div className="space-y-4 text-center md:text-left">
                            <h3 className="text-3xl lg:text-4xl font-extrabold items-center flex flex-col md:flex-row gap-4">
                                One Simple Price
                                <span className="text-sm bg-brand-yellow text-brand-blue px-4 py-1 rounded-full uppercase tracking-tighter font-bold">Limited Time</span>
                            </h3>
                            <p className="text-blue-100 max-w-sm font-light">
                                Get professional 1-on-1 instruction tailored to your specific needs and pace.
                            </p>
                        </div>

                        <div className="flex flex-col items-center justify-center space-y-4 min-w-[200px]">
                            <div className="text-center">
                                <span className="text-6xl font-black text-brand-yellow leading-none">$50</span>
                                <span className="text-xl font-medium text-blue-200 ml-1">/hr</span>
                            </div>
                            <a
                                href="tel:+13213650225"
                                className="w-full bg-brand-yellow text-brand-blue hover:bg-white transition-all px-8 py-4 rounded-2xl font-black text-lg shadow-lg active:scale-95"
                            >
                                Book Lesson
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
