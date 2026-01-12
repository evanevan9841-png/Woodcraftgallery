"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Instagram, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "Artwork Inquiry",
        message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create the message object
        const newMessage = {
            id: Date.now(),
            from: formData.name,
            email: formData.email,
            subject: formData.subject,
            date: "Just now",
            status: "unread",
            content: formData.message
        };

        // Get existing messages
        const savedMessages = localStorage.getItem("wcg_messages");
        const messages = savedMessages ? JSON.parse(savedMessages) : [];

        // Add new message to the top
        const updatedMessages = [newMessage, ...messages];

        // Save back to localStorage
        localStorage.setItem("wcg_messages", JSON.stringify(updatedMessages));

        // Show success state
        setSubmitted(true);

        // Reset form
        setFormData({ name: "", email: "", subject: "Artwork Inquiry", message: "" });

        // Hide success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <main className="min-h-screen bg-[var(--background)]">
            <Navbar />

            <header className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center md:text-left">
                <span className="text-wood-light text-[11px] uppercase tracking-[0.5em] mb-6 block font-bold font-italiana">Contact Us</span>
                <h1 className="font-italiana text-6xl md:text-8xl text-wood-primary mb-12 tracking-tight italic">The Sanctuary</h1>
            </header>

            <section className="px-6 md:px-12 max-w-7xl mx-auto pb-48 grid grid-cols-1 lg:grid-cols-2 gap-32">
                {/* Contact Info */}
                <div className="space-y-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-wood-primary mb-2">
                                <MapPin size={22} strokeWidth={1.5} />
                                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Location</span>
                            </div>
                            <p className="text-charcoal font-serif text-2xl leading-relaxed italic">
                                Dharmabhakta Marg 1,<br />
                                Dhumbharahi, Kathmandu,<br />
                                Nepal
                            </p>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-wood-primary mb-2">
                                <Phone size={22} strokeWidth={1.5} />
                                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">Inquiries</span>
                            </div>
                            <p className="text-charcoal font-serif text-2xl italic">+977 1 2345678</p>
                            <p className="text-stone-500 font-sans text-[10px] uppercase tracking-widest mt-4 font-bold">Direct (Sapta Raj): <span className="text-wood-primary">9849501525</span></p>
                        </div>
                    </div>

                    <div className="pt-20 border-t border-stone-200 dark:border-stone-800">
                        <h3 className="font-italiana text-4xl text-wood-primary mb-12 italic tracking-tight">Send an Inquiry</h3>

                        <AnimatePresence>
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 p-8 flex items-center gap-6 mb-10"
                                >
                                    <CheckCircle className="text-green-500" size={32} />
                                    <div>
                                        <h4 className="font-serif text-xl text-green-800 dark:text-green-400">Message Received</h4>
                                        <p className="text-green-600 dark:text-green-500 text-sm italic">Thank you for reaching out. We will connect with you shortly.</p>
                                    </div>
                                </motion.div>
                            ) : null}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 block font-bold">Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-4 text-charcoal focus:border-wood-primary outline-none transition-colors font-medium"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 block font-bold">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-4 text-charcoal focus:border-wood-primary outline-none transition-colors font-medium"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 block font-bold">Nature of Inquiry</label>
                                <select
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-4 text-charcoal focus:border-wood-primary outline-none transition-colors font-medium appearance-none"
                                >
                                    <option>Artwork Inquiry</option>
                                    <option>Commission Project</option>
                                    <option>Workshop Booking</option>
                                    <option>Visit Request</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 block font-bold">Your Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-4 text-charcoal focus:border-wood-primary outline-none transition-colors resize-none font-medium"
                                    placeholder="Tell us about your interest..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="px-16 py-6 bg-wood-primary text-white font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-wood-secondary transition-all shadow-xl"
                            >
                                Submit Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* Map / Image */}
                <div className="relative aspect-square lg:aspect-auto bg-stone-100 overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800">
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/40 dark:bg-black/40 backdrop-blur-[2px]">
                        <div className="text-center p-16 bg-white dark:bg-stone-900 shadow-2xl border border-stone-100 dark:border-stone-800 max-w-sm">
                            <MapPin size={48} className="text-wood-primary mx-auto mb-8 opacity-75" strokeWidth={1} />
                            <p className="text-stone-400 font-sans text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Location Map</p>
                            <p className="text-charcoal text-lg font-serif italic leading-relaxed">
                                Located in the quiet residential zone of Dhumbharahi, providing a calm sanctuary for art.
                            </p>
                        </div>
                    </div>
                    <img
                        src="/images/hero.png"
                        alt="Gallery Entrance"
                        className="w-full h-full object-cover grayscale transition-all duration-1000 scale-105"
                    />
                </div>
            </section>

            <Footer />
        </main>
    );
}
