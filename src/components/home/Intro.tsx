"use client";

import { motion } from "framer-motion";

export default function Intro() {
    return (
        <section className="py-40 px-6 md:px-12 bg-white flex justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 border border-wood-primary rounded-full" />
                <div className="absolute bottom-10 right-10 w-96 h-96 border border-wood-primary rounded-full" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-wood-light text-[11px] uppercase tracking-[0.4em] mb-8 block font-bold">A Legacy of Excellence</span>
                    <h2 className="font-serif text-4xl md:text-6xl text-wood-primary mb-12 leading-tight italic">
                        Founded by Pratham Raj & Sapta Raj Bajracharya
                    </h2>
                    <p className="text-charcoal font-sans text-xl md:text-2xl leading-[1.8] italic font-medium mb-12">
                        "Our woodcraft is not just an art form; it is a social project focused on community development and the preservation of Newari heritage."
                    </p>
                    <div className="w-24 h-px bg-wood-light mx-auto mb-12" />
                    <p className="text-stone-500 font-sans text-lg max-w-2xl mx-auto leading-relaxed font-medium">
                        Winners of multiple National Awards, the Bajracharya brothers bridge ancient traditions with modern, minimalistic architecture.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
