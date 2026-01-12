"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/images/hero.png"
                    alt="Traditional Wood Sculpture"
                    fill
                    className="object-cover brightness-[0.4]"
                    priority
                />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <span className="text-wood-light text-[12px] md:text-[14px] uppercase tracking-[0.8em] mb-8 block font-black drop-shadow-sm font-italiana">The Soul of Traditional Art</span>
                    <h1 className="font-serif text-6xl md:text-[10rem] text-white mb-10 tracking-tighter leading-[0.85] font-normal drop-shadow-2xl">
                        Wood Craft <br />
                        <span className="text-wood-light font-italiana italic opacity-90">Gallery</span>
                    </h1>

                    <p className="font-sans text-stone-200 text-sm md:text-xl tracking-[0.3em] uppercase mb-16 max-w-3xl mx-auto border-y border-white/10 py-8 font-bold leading-relaxed">
                        Preserving Heritage Through the Chisel
                    </p>

                    <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                        <Link
                            href="/gallery"
                            className="px-12 py-5 bg-white text-wood-primary font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-wood-light hover:text-white transition-all duration-500 w-full md:w-auto shadow-2xl"
                        >
                            Explore Collection
                        </Link>
                        <Link
                            href="/artists"
                            className="px-12 py-5 border border-white/30 text-white font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-wood-primary transition-all duration-500 w-full md:w-auto backdrop-blur-sm"
                        >
                            The Artisans
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Bottom info */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-12 hidden md:block"
            >
                <p className="text-[10px] uppercase tracking-[0.5em] text-white/50 font-bold">
                    Kathmandu • Nepal
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 right-12 hidden md:block"
            >
                <div className="flex gap-6 items-center">
                    <div className="w-16 h-px bg-white/20"></div>
                    <p className="text-[10px] uppercase tracking-[0.5em] text-white/50 font-bold">
                        Established 2011
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
