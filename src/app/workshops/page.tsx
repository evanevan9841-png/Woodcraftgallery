"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState, useEffect } from "react";

export default function WorkshopsPage() {
    const [sessions, setSessions] = useState<any[]>([]);

    useEffect(() => {
        const savedWorkshops = localStorage.getItem("wcg_workshops");
        if (savedWorkshops) {
            setSessions(JSON.parse(savedWorkshops));
        } else {
            setSessions([
                {
                    title: "Craft Your Gift Session",
                    duration: "1 Day Art Session",
                    price: "Inquire",
                    description: "A specialized one-day campaign designed for art enthusiasts to create a unique wooden masterpiece.",
                    idealFor: "Art Enthusiasts & Dreamers"
                },
                {
                    title: "Traditional Woodworking",
                    duration: "Comprehensive Training",
                    price: "Inquire",
                    description: "Our core training programs focused on low-relief and architectural wood carving.",
                    idealFor: "Aspiring Artisans"
                }
            ]);
        }
    }, []);

    return (
        <main className="min-h-screen bg-[var(--background)]">
            <Navbar />

            <header className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center">
                <span className="text-wood-light text-[11px] uppercase tracking-[0.5em] mb-6 block font-bold font-italiana">Immersive Heritage</span>
                <h1 className="font-italiana text-6xl md:text-8xl text-wood-primary mb-12 tracking-tight italic">Workshops</h1>
                <p className="text-stone-500 font-sans text-xl max-w-2xl mx-auto leading-[1.8] italic font-medium">
                    The art of woodcraft is best understood through the hands. We open our workshop
                    to those who wish to experience the patience required for tradition.
                </p>
            </header>

            <section className="px-6 md:px-12 max-w-7xl mx-auto pb-48">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {sessions.map((session, index) => (
                        <div key={index} className="bg-[var(--card-bg)] border border-stone-200 dark:border-stone-800 p-12 flex flex-col hover:border-wood-primary transition-all duration-500 group shadow-xl">
                            <span className="text-wood-light font-sans text-[11px] font-bold uppercase tracking-widest mb-8 block">{session.duration || "Session"}</span>
                            <h2 className="font-italiana text-4xl text-charcoal mb-8 tracking-tight group-hover:text-wood-primary transition-colors">{session.title}</h2>
                            <p className="text-stone-500 font-sans leading-[1.8] mb-auto pb-12 text-sm font-medium italic">
                                {session.description || "Master the techniques used in traditional Newari windows and motifs."}
                            </p>
                            <div className="pt-12 border-t border-stone-100 dark:border-stone-800 mt-12">
                                <p className="text-stone-400 font-sans text-[10px] uppercase tracking-[0.2em] mb-6 font-bold">Price: {session.price || "Contact for details"}</p>
                                <a href="/contact" className="w-full inline-block py-5 bg-stone-50 dark:bg-stone-900 text-wood-primary font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-wood-primary hover:text-white transition-all shadow-sm text-center">
                                    Book a Session
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-32 bg-[var(--card-bg)] border border-stone-200 dark:border-stone-800 p-16 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-wood-primary opacity-[0.03] rounded-bl-full" />
                    <h3 className="font-italiana text-4xl text-wood-primary mb-6 italic tracking-tight">Art Enthusiasts & Dreamers</h3>
                    <p className="text-stone-600 font-sans mb-12 leading-[1.8] max-w-2xl mx-auto text-lg italic font-medium">
                        Sapta Raj Bajracharya organizes specialized 1-day art sessions for those who wish to experience
                        the magic of wood carving first-hand.
                    </p>
                    <div className="flex flex-col items-center gap-6">
                        <p className="text-wood-primary font-sans text-3xl tracking-[0.2em] font-bold font-italiana">9849501525</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
