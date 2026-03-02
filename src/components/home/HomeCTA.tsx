import React from 'react';
import Link from 'next/link';

export const HomeCTA = () => {
    return (
        <section className="py-20 bg-brand-blue relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h3 className="text-4xl lg:text-6xl font-black text-white mb-6">
                    Only <span className="text-brand-yellow">$50</span> <span className="text-blue-200 text-3xl font-medium truncate">per hour</span>
                </h3>
                <p className="text-xl text-blue-100 mb-10 font-light">
                    Start your journey to becoming a licensed driver today with Palm Bay&apos;s most affordable driving school.
                </p>
                <Link
                    href="/contact"
                    className="inline-block bg-brand-yellow text-brand-blue px-10 py-5 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-xl active:scale-95"
                >
                    Contact Us
                </Link>
            </div>
            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute -top-1/4 -left-1/4 w-1/2 h-full bg-white rounded-full blur-[120px]" />
                <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-full bg-brand-yellow rounded-full blur-[120px]" />
            </div>
        </section>
    );
};
