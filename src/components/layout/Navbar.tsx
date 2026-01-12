"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
    { name: "Artists", href: "/artists" },
    { name: "Workshops", href: "/workshops" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        // Initialize theme
        const savedTheme = localStorage.getItem("wcg_theme");
        if (savedTheme === "dark") {
            setIsDark(true);
            document.documentElement.classList.add("dark");
        } else {
            setIsDark(false);
            document.documentElement.classList.remove("dark");
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);
        if (newTheme) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("wcg_theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("wcg_theme", "light");
        }
    };

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 md:px-12",
                scrolled ? "bg-white/80 backdrop-blur-md border-b border-stone-200 py-3" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="group">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col"
                    >
                        <span className={cn(
                            "font-serif text-xl md:text-2xl tracking-widest transition-colors uppercase",
                            scrolled ? "text-wood-primary hover:text-wood-secondary" : "text-white hover:text-wood-light"
                        )}>
                            Wood Craft Gallery
                        </span>
                        <span className={cn(
                            "text-[10px] uppercase tracking-[0.3em] font-sans font-medium transition-colors",
                            scrolled ? "text-stone-500" : "text-white/60"
                        )}>
                            Kathmandu • Nepal
                        </span>
                    </motion.div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-8 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "font-sans text-[11px] uppercase tracking-[0.2em] transition-colors relative group font-semibold",
                                scrolled ? "text-stone-600 hover:text-wood-primary" : "text-white hover:text-wood-light"
                            )}
                        >
                            {link.name}
                            <span className={cn(
                                "absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full",
                                scrolled ? "bg-wood-primary" : "bg-white"
                            )} />
                        </Link>
                    ))}
                    <button
                        onClick={toggleTheme}
                        className={cn(
                            "p-2 rounded-full transition-all duration-300",
                            scrolled ? "hover:bg-stone-100 text-stone-600" : "hover:bg-white/10 text-white"
                        )}
                        aria-label="Toggle Theme"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <Link href="/contact" className={cn(
                        "ml-4 px-6 py-2 text-[11px] uppercase tracking-widest transition-all",
                        scrolled ? "bg-wood-primary text-white hover:bg-wood-secondary" : "bg-white text-wood-primary hover:bg-wood-light hover:text-white"
                    )}>
                        Visit Us
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "md:hidden transition-colors",
                        scrolled ? "text-stone-800" : "text-white"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-white border-b border-stone-200 p-8 md:hidden flex flex-col gap-6 items-center shadow-xl"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="font-sans text-sm uppercase tracking-[0.2em] text-stone-600 font-bold"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={toggleTheme}
                            className="flex items-center gap-2 font-sans text-sm uppercase tracking-[0.2em] text-stone-600 font-bold mt-4"
                        >
                            {isDark ? <><Sun size={18} /> Light Mode</> : <><Moon size={18} /> Dark Mode</>}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
