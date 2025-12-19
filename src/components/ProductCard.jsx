import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = (e) => {
        e.preventDefault(); // Prevent navigation when clicking play
        e.stopPropagation();
        setIsPlaying(!isPlaying);
        // Simulate audio playback stop after 5 seconds
        if (!isPlaying) {
            setTimeout(() => setIsPlaying(false), 5000);
        }
    };

    return (
        <Link to={`/product/${product.id}`} className="block h-full">
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative overflow-hidden rounded-xl bg-surface-dark glass-panel-hover transition-all duration-500 cursor-pointer h-full ${product.featured ? 'lg:col-span-2 lg:row-span-2' : ''}`}
            >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${product.image}')` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90 transition-opacity"></div>

                {product.featured && (
                    <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(6,188,249,0.4)] z-10">
                        <span className="text-xs font-bold text-black uppercase tracking-wider">Flagship Series</span>
                    </div>
                )}

                <div className={`absolute bottom-0 left-0 w-full p-6 ${product.featured ? 'p-8 translate-y-2 group-hover:translate-y-0' : ''} transition-transform duration-500`}>
                    {product.featured ? (
                        <div className="flex flex-col gap-3">
                            <h3 className="text-3xl md:text-4xl font-black text-white leading-tight uppercase italic">{product.name}</h3>
                            <div className="flex flex-wrap gap-2 mb-2">
                                <span className="px-2 py-1 rounded text-[10px] font-bold bg-[#27353a] text-white uppercase border border-white/10">{product.category}</span>
                                <span className="px-2 py-1 rounded text-[10px] font-bold bg-[#27353a] text-white uppercase border border-white/10">{product.specs.sound}</span>
                            </div>

                            {/* Audio Player Control */}
                            <button
                                onClick={handlePlay}
                                className={`w-full py-3 mt-2 rounded-lg font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${isPlaying
                                        ? 'bg-primary text-black shadow-[0_0_20px_rgba(6,188,249,0.5)]'
                                        : 'bg-white/10 text-white hover:bg-white/20'
                                    }`}
                            >
                                {isPlaying ? (
                                    <>
                                        <span className="material-symbols-outlined animate-spin">graphic_eq</span>
                                        Playing Audio...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">play_circle</span>
                                        Hear The Rumble
                                    </>
                                )}
                            </button>

                            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-2">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key}>
                                        <p className="text-[10px] text-[#9bb3bb] uppercase tracking-wider">{key}</p>
                                        <p className="text-sm font-bold text-white truncate">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="text-xl md:text-2xl font-bold text-white uppercase truncate pr-2">{product.name}</h4>
                                <button
                                    onClick={handlePlay}
                                    className={`size-8 rounded-full flex items-center justify-center transition-all ${isPlaying ? 'bg-primary text-black' : 'bg-white/10 text-white hover:bg-primary hover:text-black'
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-sm">{isPlaying ? 'stop' : 'play_arrow'}</span>
                                </button>
                            </div>
                            <p className="text-[#9bb3bb] text-xs uppercase tracking-wide mb-3">{product.category}</p>
                            <ul className="text-xs text-[#d1d5db] space-y-1 border-t border-white/10 pt-2">
                                {Object.entries(product.specs).slice(0, 3).map(([key, value]) => (
                                    <li key={key} className="flex justify-between">
                                        <span className="capitalize">{key}:</span> <span className="font-bold truncate max-w-[100px]">{value}</span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </motion.div>
        </Link>
    );
};

export default ProductCard;
