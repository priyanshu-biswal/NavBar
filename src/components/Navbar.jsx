import React, { useState } from 'react';

const NavLinks = [
    { name: 'Home', href:'#home' },
    { name: 'How it Works', href:'#how-it-works' },
    { name: 'Features', href:'#features' },
    { name: 'Pricing', href:'#pricing' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full font-sans">
            <nav
            className="
            bg-emerald-600 text-white
            lg:bg-white lg:text-gray-800 lg:border-b lg:border-gray-200
            px-6 py-5 lg:px-10 lg:py-4
            transition-colors duration-200">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:item-center lg:justify-between gap-6 lg:gap-6">
                    <div className="flex item-center justify-between">
                        <a href="#" className="text-lg font-bold tracking-tight">
                            Logo
                        </a>
                        <button
                            type="button"
                            onClick={()=>setIsOpen(!isOpen)}
                            className="sm:hidden p-1.5 rounded-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-2 focus:ring-white/50"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                            >
                                {isOpen ?(
                                    <img
                                     src = "https://api.iconify.design/heroicons/x-mark.svg?color=%23ffffff"
                                     alt="close menu"
                                     className="w-6 h-6"
                                     />
                                ):(
                                    <img 
                                    src ="https://api.iconify.design/heroicons/bar-3.svg?color=%23ffffff"
                                    alt = "open menu"
                                    className="w-6 h-6"
                                    />
                                )
                                }
                            </button>
                    </div>
                   <div 
                   className={`
                    ${isOpen ? 'flex' : 'hidden'}
                    lg:flex flex-col items-center space-y-5
                    lg:flex-row lg:space-y-0 lg:space-x-8 lg:justify-end
                    `}
                    >
                    {NavLinks.map((link)=>(
                        <a
                        key={link.name}
                        href={link.href}
                        onClick={()=> setIsOpen(false)}
                        className="text-base font-medium hover:text-emerald-100 lg:hover-emerald-600 transition-colors"
                        >
                        {link.name}
                        </a>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    );
}