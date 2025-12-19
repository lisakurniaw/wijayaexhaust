import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 relative bg-background-dark">
            <div className="container mx-auto px-4">
                <div className="glass-panel relative rounded-2xl p-10 md:p-16 overflow-hidden border border-primary/20">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">Ready to Build Yours?</h2>
                            <p className="text-[#9bb3bb] text-lg">Customize your own exhaust system today. We ship worldwide from Indonesia.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                            <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-background-dark font-bold rounded-lg shadow-[0_0_20px_rgba(6,188,249,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined">build</span>
                                Start Your Build
                            </button>
                            <button className="px-8 py-4 bg-transparent border border-[#9bb3bb] text-white hover:bg-white/5 hover:border-white font-bold rounded-lg transition-all flex items-center justify-center">
                                WhatsApp Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
