import React, { useState } from 'react';

const NavLinks = [
    { name: 'Home', href: '#home' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full font-sans">
            <nav
                className="
                bg-emerald-600 text-white
                lg:bg-white lg:text-gray-800 lg:border-b lg:border-gray-200
                px-6 py-5 md:px-8 lg:px-10 lg:py-4
                transition-colors duration-200"
            >
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="flex items-center justify-between">
                        <a
                            href="#"
                            className="text-lg font-bold tracking-tight text-white lg:text-emerald-600 transition-colors"
                        >
                            Logo
                        </a>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-1.5 rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-white/50"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? (
                                <img
                                    src="https://api.iconify.design/heroicons/x-mark.svg?color=%23ffffff"
                                    alt="Close menu"
                                    className="w-6 h-6"
                                />
                            ) : (
                                <img
                                    src="https://api.iconify.design/heroicons/bars-3.svg?color=%23ffffff"
                                    alt="Open menu"
                                    className="w-6 h-6"
                                />
                            )}
                        </button>
                    </div>

                    <div
                        className={`
                        ${isOpen ? 'flex' : 'hidden'}
                        md:flex flex-col items-center space-y-5
                        md:flex-row md:space-y-0 md:space-x-6 lg:space-x-8 md:justify-end
                        `}
                    >
                        {NavLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-medium hover:text-emerald-100 lg:hover:text-emerald-600 transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="#create-account"
                            onClick={() => setIsOpen(false)}
                            className="
                            px-5 py-2.5 rounded-lg text-base font-medium transition-colors
                            bg-white text-emerald-600 hover:bg-emerald-50
                            lg:bg-emerald-600 lg:text-white lg:hover:bg-emerald-700"
                        >
                            Create My Account
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}