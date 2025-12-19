import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-background-dark/90 via-transparent to-background-dark/90 z-10"></div>
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop')" }}></div>
            </div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-4 text-center max-w-4xl pt-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-[0.1em] mb-6 uppercase"
                >
                    <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                    Kalimanah Wetan's Finest
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-white text-5xl md:text-8xl font-black leading-[0.9] tracking-[-0.03em] mb-6 drop-shadow-2xl"
                >
                    FORGED IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#9bb3bb]">SOUND</span> &amp; <span className="text-primary">STEEL</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-[#9bb3bb] text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-10"
                >
                    Premium custom exhaust systems from the metal artisans of Purbalingga to the world.
                </motion.p>

                {/* Filter Bar (Visual Only for Hero) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="glass-panel p-2 rounded-xl inline-flex flex-wrap justify-center gap-2 mx-auto max-w-full"
                >
                    <button className="px-6 py-2.5 rounded-lg bg-primary text-background-dark text-sm font-bold shadow-[0_0_15px_rgba(6,188,249,0.4)] transition-all">All Builds</button>
                    <button className="px-6 py-2.5 rounded-lg text-white hover:bg-white/5 hover:text-primary transition-all text-sm font-medium">Sportster</button>
                    <button className="px-6 py-2.5 rounded-lg text-white hover:bg-white/5 hover:text-primary transition-all text-sm font-medium">Dyna</button>
                    <button className="px-6 py-2.5 rounded-lg text-white hover:bg-white/5 hover:text-primary transition-all text-sm font-medium">Softail</button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
