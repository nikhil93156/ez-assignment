import React, { useEffect, useState } from 'react';
import hamBurgerIcon from '../assets/burger.png';
import openBurgerIcon from '../assets/open.png';
import { Link } from 'react-router-dom';

const Nav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: 'Services', path: '/services' },
        { name: 'Our Story', path: '/about' },
    ];

    // Close menu on Escape and when resizing to desktop
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        const onResize = () => {
            if (window.innerWidth >= 768) setIsMenuOpen(false); // MD breakpoint
        };
        window.addEventListener('keydown', onKey);
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    // Small decorative icon (inline SVG) to avoid needing another asset
 

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-gray-100/80 backdrop-blur-sm shadow-sm">
            <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-6">
                <div className="flex justify-between items-center h-15">
                    {/* Logo / Home link */}
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-title text-red-700 font-bold">
                            Varnan
                        </Link>
                    </div>

                    {/* Desktop nav (hidden on small screens) */}
                    <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center font-body text-sm font-medium">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className="text-gray-700 hover:text-red-600 transition duration-300 whitespace-nowrap"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <Link
                            to="/contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center px-6 py-2 bg-orange-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition duration-300 ml-4 text-sm whitespace-nowrap"
                        >
                            Let's Talk
                        </Link>
                       
                    </nav>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsMenuOpen((s) => !s)}
                            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 z-50"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            {isMenuOpen ? (
                                <img src={openBurgerIcon} alt="Close menu" className="w-6 h-6" />
                            ) : (
                                <img src={hamBurgerIcon} alt="Open menu" className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            <div
                id="mobile-menu"
                className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-gray-100 border-t border-gray-200 z-40`}
            >
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-red-600 transition duration-150"
                        >
                            {item.name}
                        </Link>
                    ))}

                    <div className="pt-4 px-3 pb-2">
                        <Link
                            to="/contact"
                            className="w-full text-center block px-4 py-2 bg-orange-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition duration-300 text-base"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Let's Talk
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Nav;