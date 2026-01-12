"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const featuredArt = [
    {
        id: 1,
        title: "Hand-Carved Buddha Head",
        artist: "Bajracharya Family",
        image: "/images/artwork1.png",
        category: "Sculpture"
    },
    {
        id: 2,
        title: "Traditional Aakhi Jhyal",
        artist: "Master Woodworkers",
        image: "/images/artwork2.png",
        category: "Architecture"
    }
];

export default function FeaturedGallery() {
    return (
        <section className="py-32 bg-[#fdfaf6] px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-20 border-b border-stone-200 pb-10">
                    <div>
                        <h2 className="font-serif text-5xl text-wood-primary mb-4 tracking-tight">The Collection</h2>
                        <p className="text-stone-400 font-sans uppercase tracking-[0.3em] text-[10px] font-bold">Selected Masterpieces</p>
                    </div>
                    <Link
                        href="/gallery"
                        className="text-wood-primary font-sans text-xs uppercase tracking-widest hover:text-wood-light transition-colors border-b border-wood-primary pb-1 font-bold"
                    >
                        View Entire Gallery
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    {featuredArt.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-stone-100 shadow-xl">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                            </div>
                            <div className="pl-4 border-l-2 border-wood-light">
                                <span className="text-wood-light font-serif italic text-base mb-2 block">{item.category}</span>
                                <h3 className="font-serif text-3xl text-charcoal mb-2 tracking-tight">{item.title}</h3>
                                <p className="text-stone-400 font-sans text-[10px] uppercase tracking-[0.2em] font-bold">{item.artist}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
