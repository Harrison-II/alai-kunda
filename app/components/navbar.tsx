"use client"
import Link from 'next/link';
import { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const items = [
        {
            name :"Porfolio",
            href: "/#portfolio"
        },
        {
            name :"Services",
            href: "/#service"
        },
        {
            name :"Contact",
            href: "/#contact"
        }
    ]

    return (
        <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
            {/* Glossy Background Layer */}
            <div className="absolute inset-0 bg-background/70 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-white/20 after:content-[''] after:absolute after:inset-0 after:bg-linear-to-b after:from-white/20 after:to-transparent after:pointer-events-none" />

            <div className="flex justify-between items-center w-full px-8 py-6 max-w-screen-2xl mx-auto relative">
                
                {/* Fixed-width floating border */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] h-px bg-outline-variant/15" />

                {/* Logo */}
                <div className="text-xl md:text-2xl font-headline tracking-tighter z-50">
                    <Link href={"/"}>The Couture Atelier</Link>
                    
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-12">
                    {items.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="group relative font-headline tracking-widest uppercase text-sm text-[#5d605c] hover:text-primary transition-colors duration-300 py-1"
                        >
                            {item.name}
                            {/* Pointer Hover Effect (Sliding Underline) */}
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-6">
                    <button className="hidden sm:block bg-primary text-on-primary px-6 py-2 rounded-sm text-xs tracking-widest uppercase hover:opacity-80 transition-all active:scale-95 cursor-pointer shadow-sm">
                        Book Appointment
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden z-50 flex flex-col gap-1.5 cursor-pointer p-2"
                        aria-label="Toggle Menu"
                    >
                        <span className={`h-px w-6 bg-primary transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`h-px w-6 bg-primary transition-all ${isOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-px w-6 bg-primary transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>

                {/* Mobile Overlay Menu */}
                <div className={`
                    fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out
                    ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
                `}>
                    <div className="flex flex-col items-center space-y-10">
                        {items.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="group relative font-headline text-3xl tracking-widest uppercase text-on-surface transition-all"
                            >
                                <span className="group-hover:italic transition-all">{item.name}</span>
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-primary transition-all duration-300 group-hover:w-12" />
                            </a>
                        ))}
                        <button className="mt-8 bg-primary text-on-primary px-10 py-4 rounded-sm text-sm tracking-widest uppercase active:scale-95 shadow-lg">
                            Book Appointment
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
};

export default Navbar;