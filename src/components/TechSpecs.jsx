import React from 'react';

const TechSpecs = () => {
    return (
        <section id="origin" className="py-24 bg-[#0c161a] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/2">
                        <div className="relative rounded-2xl overflow-hidden aspect-video border border-[#27353a] group">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                            <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1565043589221-1a6fd09dc5e6?q=80&w=1974&auto=format&fit=crop" alt="Welder" />
                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <button className="size-16 rounded-full bg-primary/90 text-background-dark flex items-center justify-center pl-1 hover:scale-110 transition-transform shadow-[0_0_30px_rgba(6,188,249,0.5)]">
                                    <span className="material-symbols-outlined text-4xl">play_arrow</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="inline-block px-3 py-1 mb-4 rounded-full bg-[#27353a] border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                            The Wijaya Way
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-tight">Precision Engineering <br />From Kalimanah Wetan</h2>
                        <div className="space-y-6">
                            {[
                                { icon: "network_node", title: "Flow Dynamics", desc: "Every pipe is mandrel bent in our Purbalingga workshop to ensure optimal exhaust flow." },
                                { icon: "graphic_eq", title: "Acoustic Tuning", desc: "Tuned baffle systems create a deep, aggressive rumble that defines the machine." },
                                { icon: "handyman", title: "TIG Welded", desc: "Hand-welded by master craftsmen using 304 Stainless Steel for maximum durability." }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="size-12 rounded-lg bg-[#27353a] flex items-center justify-center shrink-0 text-primary">
                                        <span className="material-symbols-outlined">{item.icon}</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white text-lg font-bold mb-1">{item.title}</h4>
                                        <p className="text-[#9bb3bb] text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechSpecs;
