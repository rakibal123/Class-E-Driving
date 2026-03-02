import React from 'react';
import { ShieldCheck, Clock, Heart, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

const homeFeatures = [
    {
        title: "Certified Instructor",
        description: "Professional and licensed training from experienced experts.",
        icon: <ShieldCheck className="w-8 h-8 text-brand-blue" />,
    },
    {
        title: "Flexible Scheduling",
        description: "Lessons that fit your busy life. Weekends and evenings available.",
        icon: <Clock className="w-8 h-8 text-brand-blue" />,
    },
    {
        title: "Safe & Friendly Training",
        description: "A patient environment focused on safety and driver confidence.",
        icon: <Heart className="w-8 h-8 text-brand-blue" />,
    },
    {
        title: "Affordable Price",
        description: "Quality instruction at competitive rates with no hidden fees.",
        icon: <DollarSign className="w-8 h-8 text-brand-blue" />,
    },
];

export const Features = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-black text-gray-900">
                        Why Choose <span className="text-brand-blue">Class E?</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {homeFeatures.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl border border-gray-50 shadow-soft hover:border-brand-blue/20 hover:-translate-y-1 transition-all group"
                        >
                            <div className="mb-6 p-3 bg-brand-blue/5 rounded-2xl w-fit group-hover:bg-brand-blue group-hover:text-white transition-colors">
                                {React.cloneElement(feature.icon as React.ReactElement<{ className?: string }>, {
                                    className: cn(
                                        (feature.icon as React.ReactElement<{ className?: string }>).props.className,
                                        'w-8 h-8 group-hover:text-brand-yellow transition-colors'
                                    )
                                })}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 font-light leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
