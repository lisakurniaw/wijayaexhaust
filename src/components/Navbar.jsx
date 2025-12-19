import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const isHome = location.pathname === '/';

    const handleNav = (e, item) => {
        e.preventDefault();
        const targetId = item.toLowerCase();

        if (isHome) {
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            } else if (item === 'Home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } else {
            navigate(`/#${targetId}`);
            // Small timeout to allow navigation to complete before scrolling
            setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'Home') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }, 100);
        }
        setIsOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 glass-panel border-b border-b-[#27353a]/50">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-4 text-white">
                        <div className="size-8 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_6_319)">
                                    <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6_319"><rect fill="white" height="48" width="48"></rect></clipPath>
                                </defs>
                            </svg>
                        </div>
                        <h2 className="text-white text-xl font-bold tracking-tight uppercase">WIJAYA EXHAUST</h2>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {['Home', 'Shop', 'Gallery', 'Origin', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={(e) => handleNav(e, item)}
                                className="text-[#9bb3bb] hover:text-primary transition-colors text-sm font-medium uppercase tracking-wide cursor-pointer"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-[#9bb3bb] hover:text-white transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        <button className="hidden sm:flex h-10 px-6 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-lg items-center justify-center text-sm font-bold tracking-wide transition-all duration-300">
                            INQUIRE
                        </button>
                        <button
                            className="md:hidden p-2 text-white"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-background-dark border-t border-[#27353a]">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {['Home', 'Shop', 'Gallery', 'Origin', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={(e) => handleNav(e, item)}
                                className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
