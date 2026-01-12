import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-stone-50 border-t border-stone-200 pt-24 pb-12 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
                <div>
                    <h3 className="font-serif text-2xl text-wood-primary mb-8 tracking-wider uppercase">Wood Craft Gallery</h3>
                    <p className="text-stone-600 font-sans leading-relaxed mb-10 max-w-sm text-sm">
                        A digital sanctuary for traditional Nepali wooden art, preserving craftsmanship and heritage in the heart of Kathmandu. We celebrate the intersection of history and creativity.
                    </p>
                    <div className="flex gap-6">
                        <Link href="https://www.instagram.com/wood.craft.gallery/" target="_blank" className="text-stone-400 hover:text-wood-primary transition-colors">
                            <Instagram size={22} strokeWidth={1.5} />
                        </Link>
                        <Link href="mailto:info@woodcraftgallery.com" className="text-stone-400 hover:text-wood-primary transition-colors">
                            <Mail size={22} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>

                <div>
                    <h4 className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone-400 mb-10 font-bold">Navigation</h4>
                    <ul className="grid grid-cols-2 gap-y-5 gap-x-8">
                        <li><Link href="/gallery" className="text-stone-600 hover:text-wood-primary transition-colors text-sm font-medium">Gallery</Link></li>
                        <li><Link href="/artists" className="text-stone-600 hover:text-wood-primary transition-colors text-sm font-medium">Artists</Link></li>
                        <li><Link href="/workshops" className="text-stone-600 hover:text-wood-primary transition-colors text-sm font-medium">Workshops</Link></li>
                        <li><Link href="/about" className="text-stone-600 hover:text-wood-primary transition-colors text-sm font-medium">About</Link></li>
                        <li><Link href="/contact" className="text-stone-600 hover:text-wood-primary transition-colors text-sm font-medium">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone-400 mb-10 font-bold">Visit Us</h4>
                    <ul className="space-y-6">
                        <li className="flex items-start gap-4 text-stone-600">
                            <MapPin size={20} className="text-wood-primary mt-1 shrink-0" strokeWidth={1.5} />
                            <span className="text-sm font-medium leading-relaxed italic">Dharmabhakta Marg 1, Dhumbharahi,<br />Kathmandu, Nepal</span>
                        </li>
                        <li className="flex items-center gap-4 text-stone-600">
                            <Phone size={20} className="text-wood-primary shrink-0" strokeWidth={1.5} />
                            <span className="text-sm font-medium">+977 1234567890</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-stone-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-stone-400 text-[10px] tracking-[0.2em] uppercase font-semibold">
                    © {new Date().getFullYear()} Wood Craft Gallery. All rights reserved.
                </p>
                <div className="flex gap-8">
                    <span className="text-stone-400 text-[10px] tracking-[0.2em] uppercase font-semibold">Tradition</span>
                    <span className="text-stone-400 text-[10px] tracking-[0.2em] uppercase font-semibold">Craft</span>
                    <span className="text-stone-400 text-[10px] tracking-[0.2em] uppercase font-semibold">Heritage</span>
                </div>
            </div>
        </footer>
    );
}
