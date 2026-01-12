"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Sculpture", "Architecture", "Painting", "Drawing"];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        const savedPhotos = localStorage.getItem("wcg_photos");
        if (savedPhotos) {
            setItems(JSON.parse(savedPhotos));
        } else {
            setItems([
                { id: 1, title: "Buddha Head", category: "Sculpture", image: "/images/artwork1.png" },
                { id: 2, title: "Lattice Window", category: "Architecture", image: "/images/artwork2.png" },
                { id: 3, title: "Artist at Work", category: "Drawing", image: "/images/instagram_feed.png" },
                { id: 4, title: "Traditional Motif", category: "Painting", image: "/images/hero.png" },
                { id: 5, title: "Deity Sculpture", category: "Sculpture", image: "/images/hero.png" },
            ]);
        }
    }, []);

    const filteredItems = activeCategory === "All"
        ? items
        : items.filter(item => item.category === activeCategory);

    return (
        <main className="min-h-screen bg-[var(--background)]">
            <Navbar />

            <header className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center">
                <span className="text-wood-light text-[11px] uppercase tracking-[0.5em] mb-6 block font-bold font-italiana">Our Exhibition</span>
                <h1 className="font-italiana text-6xl md:text-8xl text-wood-primary mb-16 tracking-tight italic">The Gallery</h1>

                <div className="flex flex-wrap justify-center gap-12 mb-20 border-b border-stone-200 dark:border-stone-800 pb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`font-italiana text-[13px] uppercase tracking-[0.3em] font-bold transition-all pb-4 relative ${activeCategory === cat ? "text-wood-primary" : "text-stone-400 hover:text-wood-light"
                                }`}
                        >
                            {cat}
                            {activeCategory === cat && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-wood-primary"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </header>

            <section className="px-6 md:px-12 max-w-7xl mx-auto pb-48">
                {filteredItems.length === 0 ? (
                    <div className="text-center py-20 text-stone-400 font-serif italic text-2xl">
                        No items found in this collection.
                    </div>
                ) : (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.6 }}
                                    className="break-inside-avoid relative group cursor-pointer shadow-lg hover:shadow-2xl transition-all"
                                >
                                    <div className="relative overflow-hidden bg-[var(--card-bg)] border border-stone-100 dark:border-stone-800">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-auto grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-wood-primary/0 group-hover:bg-wood-primary/20 transition-all duration-500" />
                                        <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                            <p className="text-wood-light font-sans text-[10px] uppercase tracking-widest mb-2 font-bold">{item.category}</p>
                                            <h3 className="text-charcoal font-serif text-2xl tracking-tight">{item.title}</h3>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </section>

            <Footer />
        </main>
    );
}
