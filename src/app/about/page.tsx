import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#fdfaf6]">
            <Navbar />

            <section className="pt-48 pb-32 px-6 md:px-12 max-w-5xl mx-auto">
                <span className="text-wood-light text-[11px] uppercase tracking-[0.4em] mb-6 block text-center font-bold font-italiana">Our Heritage</span>
                <h1 className="font-italiana text-6xl md:text-8xl text-wood-primary mb-24 text-center tracking-tight italic">
                    Tradition Breathes <br /> Through Wood
                </h1>

                <div className="space-y-16 text-stone-600 font-sans text-xl leading-[1.8] first-letter:text-6xl first-letter:font-serif first-letter:mr-6 first-letter:float-left first-letter:text-wood-primary italic font-medium">
                    <p>
                        Wood Craft Gallery is more than just a retail space; it is a repository of culture.
                        Founded by **Pratham Raj Bajracharya** (National Award Winner 2011, 2013) and **Sapta Raj Bajracharya**
                        (Special Award for Contemporary Sculpture 2016), the gallery serves as the spiritual home for a legacy
                        of elite wood carving. In association with the **Bajracharya Woodcarving & Training Center**,
                        our mission extends beyond art—it is a social project focused on community development and
                        preserving the ancient Newari craft for future generations.
                    </p>

                    <div className="relative py-12">
                        <img
                            src="/images/hero.png"
                            alt="The Gallery Essence"
                            className="w-full aspect-video object-cover brightness-90 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute inset-0 border-[32px] border-white/10 pointer-events-none" />
                    </div>

                    <h2 className="font-italiana text-4xl text-charcoal pt-12 tracking-tight not-italic font-normal border-b border-stone-200 pb-8">From Devdaha to Kathmandu</h2>
                    <p>
                        Our roots in the Devdaha community have shaped our vision of self-employment through artistry.
                        Whether it is intricate low-relief wall decorations or massive three-dimensional spiritual sculptures,
                        every piece produced at the center represents a commitment to sustainable development and
                        architectural excellence.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-16">
                        <div className="bg-white p-16 shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-wood-primary opacity-[0.03] rounded-bl-full group-hover:scale-150 transition-transform duration-700" />
                            <h3 className="font-italiana text-3xl text-wood-primary mb-8 italic tracking-tight">The Vision</h3>
                            <p className="text-stone-500 text-lg leading-relaxed font-medium">
                                To foster a community of skilled laborers, talented artists, and entrepreneurs, bridging
                                ancient craftsmanship with modern architecture and minimalistic design.
                            </p>
                        </div>
                        <div className="bg-white p-16 shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-wood-primary opacity-[0.03] rounded-bl-full group-hover:scale-150 transition-transform duration-700" />
                            <h3 className="font-italiana text-3xl text-wood-primary mb-8 italic tracking-tight">The Mission</h3>
                            <p className="text-stone-500 text-lg leading-relaxed font-medium">
                                To conduct immersive workshops and training programs that turn wood carving into
                                a sustainable livelihood for the region's people.
                            </p>
                        </div>
                    </div>

                    <p className="text-center pt-12">
                        We invite you to witness the intersection of history and creativity in Dhumbharahi,
                        where every chisel mark tells a story.
                    </p>
                </div>
            </section>

            <Footer />
        </main>
    );
}
