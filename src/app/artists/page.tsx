import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const artists = [
    {
        name: "Sapta Raj Bajracharya",
        role: "Founder, Nationally Recognized Sculptor & Visual Artist",
        bio: "Based in Kathmandu, Sapta Raj Bajracharya is a nationally recognized sculptor whose work seamlessly bridges traditional Newari craftsmanship with contemporary visual art. As the founder of Woodcraft Gallery and a senior instructor at the Bajracharya Woodcarving & Training Center, he has dedicated his life to the mastery and propagation of wood carving.",
        tradition: "Traditional & Contemporary Wood Carving",
        image: "/images/sapta_raj.jpg",
        services: ["Art Classes", "Consultation", "Commissions", "1-Day Art Sessions"]
    },
    {
        name: "Traditional Masters",
        role: "The Bajracharya Legacy",
        bio: "The gallery is supported by a collective of master carvers from the Bajracharya lineage, each bringing decades of experience in sacred geometry, deity carving, and architectural restoration.",
        tradition: "Sacred Newari Art",
        image: "/images/artwork1.png",
        services: ["Restoration", "Sacred Carvings"]
    }
];

export default function ArtistsPage() {
    return (
        <main className="min-h-screen bg-[#fdfaf6]">
            <Navbar />

            <header className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center md:text-left">
                <span className="text-wood-light text-[11px] uppercase tracking-[0.4em] mb-6 block font-bold font-italiana">The Hands Behind the Craft</span>
                <h1 className="font-italiana text-6xl md:text-8xl text-wood-primary mb-12 tracking-tight italic">The Artisans</h1>
                <p className="text-stone-500 font-sans text-xl max-w-2xl leading-[1.8] italic font-medium">
                    The Wood Craft Gallery is driven by practitioners who see wood not as dead material,
                    but as a living medium for heritage. Led by founder Sapta Raj Bajracharya.
                </p>
            </header>

            <section className="px-6 md:px-12 max-w-7xl mx-auto pb-48">
                <div className="grid grid-cols-1 gap-48">
                    {artists.map((artist, index) => (
                        <div key={index} className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-20 items-center`}>
                            <div className="w-full md:w-1/2 aspect-square relative bg-white border border-stone-200 overflow-hidden shadow-2xl">
                                <img
                                    src={artist.image}
                                    alt={artist.name}
                                    className="w-full h-full object-cover transition-all duration-1000 grayscale hover:grayscale-0 hover:scale-110"
                                />
                                <div className="absolute inset-0 border-[20px] border-white/10" />
                            </div>
                            <div className="w-full md:w-1/2">
                                <span className="text-wood-light font-italiana italic text-2xl mb-6 block font-light">{artist.tradition}</span>
                                <h2 className="font-italiana text-4xl md:text-6xl text-charcoal mb-8 tracking-tight">{artist.name}</h2>
                                <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-10 font-bold">{artist.role}</h3>
                                <p className="text-stone-600 font-sans text-lg leading-[1.8] mb-12 italic font-medium">
                                    {artist.bio}
                                </p>

                                {artist.services && (
                                    <div className="mb-14">
                                        <p className="text-stone-400 font-sans text-[10px] uppercase tracking-widest mb-6 font-bold">Services Offered:</p>
                                        <div className="flex flex-wrap gap-4">
                                            {artist.services.map(service => (
                                                <span key={service} className="px-6 py-3 bg-white border border-stone-200 text-stone-600 text-[10px] font-sans font-bold uppercase tracking-widest shadow-sm">
                                                    {service}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <a href="/contact" className="inline-block px-12 py-5 bg-wood-primary text-white font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-wood-secondary transition-all shadow-xl">
                                    Book a Consultation
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
