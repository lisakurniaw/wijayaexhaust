import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return <div className="text-white text-center py-20">Product not found</div>;
    }

    return (
        <div className="bg-background-dark min-h-screen text-white">
            <Navbar />

            <main className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
                {/* Breadcrumb / Back */}
                <Link to="/" className="inline-flex items-center text-[#9bb3bb] hover:text-primary mb-8 transition-colors">
                    <span className="material-symbols-outlined mr-2">arrow_back</span>
                    Back to Gallery
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left: Image Gallery (Simulated with Main Image for now) */}
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(6,188,249,0.1)] border border-white/10"
                        >
                            <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
                        </motion.div>
                        {/* Placeholder for additional gallery thumbnails */}
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square rounded-lg bg-surface-dark border border-white/5 animate-pulse"></div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Specs & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="inline-block px-3 py-1 rounded text-xs font-bold bg-primary/10 text-primary uppercase border border-primary/20 mb-4">
                            {product.category} Series
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black uppercase italic mb-6 leading-tight">
                            {product.name}
                        </h1>

                        <p className="text-gray-300 text-lg mb-8 leading-relaxed border-l-4 border-primary pl-4">
                            {product.description}
                        </p>

                        {/* Specs Table */}
                        <div className="bg-surface-dark rounded-xl border border-white/10 p-6 mb-8">
                            <h3 className="text-xl font-bold uppercase mb-4 flex items-center">
                                <span className="material-symbols-outlined mr-2 text-primary">article</span>
                                Technical Specifications
                            </h3>
                            <div className="space-y-3">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key} className="flex justify-between border-b border-white/5 pb-2 last:border-0">
                                        <span className="text-[#9bb3bb] uppercase text-sm tracking-wider">{key.replace('_', ' ')}</span>
                                        <span className="font-bold text-right">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Compatibility Table */}
                        {product.compatibilityTable && (
                            <div className="bg-surface-dark rounded-xl border border-white/10 overflow-hidden mb-8">
                                <div className="p-4 bg-white/5 border-b border-white/10 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">directions_bike</span>
                                    <h3 className="text-lg font-bold uppercase text-white">Full Compatibility List</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-[#9bb3bb]">
                                        <thead className="bg-black/20 text-xs uppercase font-bold text-white">
                                            <tr>
                                                <th className="px-4 py-3">Year</th>
                                                <th className="px-4 py-3">Make</th>
                                                <th className="px-4 py-3">Model</th>
                                                <th className="px-4 py-3">Submodel</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {product.compatibilityTable.map((row, index) => (
                                                <tr key={index} className="hover:bg-white/5 transition-colors">
                                                    <td className="px-4 py-2 font-mono text-white">{row.year}</td>
                                                    <td className="px-4 py-2">{row.make}</td>
                                                    <td className="px-4 py-2 font-bold text-white">{row.model}</td>
                                                    <td className="px-4 py-2">{row.submodel}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="p-3 bg-black/20 text-[10px] text-gray-500 uppercase tracking-wider text-center">
                                    Verified Fitment Data
                                </div>
                            </div>
                        )}

                        {/* Fallback Note if Table doesn't exist but it's V-Rod */}
                        {!product.compatibilityTable && product.category === 'V-Rod' && (
                            <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 mb-8 flex items-start gap-3">
                                <span className="material-symbols-outlined text-blue-400">info</span>
                                <div>
                                    <h4 className="font-bold text-blue-400 uppercase text-sm mb-1">Fitment Guarantee</h4>
                                    <p className="text-sm text-blue-200">Verified fit for **Harley-Davidson V-Rod (VRSC)**, **Night Rod Special**, and **V-Rod Muscle** models (2002-2017). Includes mounting hardware.</p>
                                </div>
                            </div>
                        )}

                        {/* CTA */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#contact"
                                className="flex-1 bg-primary text-black font-bold py-4 rounded-xl uppercase tracking-wider hover:shadow-[0_0_20px_rgba(6,188,249,0.4)] transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">shopping_cart</span>
                                Order Now
                            </a>
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 bg-green-600 text-white font-bold py-4 rounded-xl uppercase tracking-wider hover:bg-green-500 transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">chat</span>
                                WhatsApp
                            </a>
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetail;
