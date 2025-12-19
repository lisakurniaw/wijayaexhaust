import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-background-dark border-t border-[#27353a] pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 text-white mb-6">
                            <div className="size-6 text-primary">
                                <span className="material-symbols-outlined">api</span>
                            </div>
                            <h2 className="text-lg font-bold tracking-tight uppercase">WIJAYA EXHAUST</h2>
                        </div>
                        <p className="text-[#9bb3bb] text-sm leading-relaxed max-w-sm mb-6">
                            Premium handcrafted motorcycle exhaust systems from Kalimanah Wetan, Indonesia. Built for performance, tuned for sound, and designed for the world stage.
                        </p>
                        <div className="flex gap-4">
                            {['facebook', 'instagram', 'youtube'].map(social => (
                                <a key={social} href="#" className="size-10 rounded-full bg-surface-dark border border-[#27353a] flex items-center justify-center text-[#9bb3bb] hover:text-primary hover:border-primary transition-colors">
                                    <span className="material-symbols-outlined text-lg">public</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase mb-6 text-sm tracking-wider">Shop</h4>
                        <ul className="space-y-3 text-sm text-[#9bb3bb]">
                            {['Softail', 'Dyna', 'Sportster', 'Touring', 'Custom Builds'].map(link => (
                                <li key={link}><a href="#" className="hover:text-primary transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase mb-6 text-sm tracking-wider">Company</h4>
                        <ul className="space-y-3 text-sm text-[#9bb3bb]">
                            {['Our Story', 'Dealers', 'Warranty', 'Contact', 'Shipping Policy'].map(link => (
                                <li key={link}><a href="#" className="hover:text-primary transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#27353a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#586e75]">
                    <p>&copy; 2024 Wijaya Exhaust. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
