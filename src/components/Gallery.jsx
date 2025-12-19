import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const Gallery = () => {
    const [filter, setFilter] = useState('All');

    // Get unique categories
    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <section id="gallery" className="py-20 px-4 bg-background-dark relative">
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-radial from-primary/5 to-transparent pointer-events-none"></div>
            <div className="container mx-auto max-w-[1440px]">
                {/* Header & Filter */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 px-2 gap-6">
                    <div>
                        <h3 className="text-white text-2xl font-bold uppercase tracking-tight">Featured Projects</h3>
                        <p className="text-[#9bb3bb] text-sm mt-1">Select a build to view detailed specs</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === cat
                                        ? 'bg-primary text-background-dark shadow-[0_0_10px_rgba(6,188,249,0.4)]'
                                        : 'bg-surface-dark text-gray-400 hover:text-white border border-[#27353a]'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Gallery;
