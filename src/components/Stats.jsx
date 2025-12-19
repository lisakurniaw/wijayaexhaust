import React from 'react';

const Stats = () => {
    return (
        <section id="shop" className="border-y border-[#27353a] bg-surface-dark/50">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 text-center">
                    {[
                        { val: "5K+", label: "Pipes Built" },
                        { val: "100%", label: "Hand Welded in Indonesia" },
                        { val: "Global", label: "Shipping (DHL/FedEx)" }
                    ].map((stat, idx) => (
                        <div key={idx}>
                            <p className="text-3xl font-bold text-white mb-1">{stat.val}</p>
                            <p className="text-xs uppercase tracking-wider text-[#9bb3bb]">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
