import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Link from "next/link";
import FeaturedGallery from "@/components/home/FeaturedGallery";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Intro />
      <FeaturedGallery />

      {/* Workshop Preview Section */}
      <section className="py-40 bg-white px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="order-2 md:order-1">
            <span className="text-wood-light font-sans text-[11px] font-bold uppercase tracking-[0.4em] mb-6 block">Immersive Experience</span>
            <h2 className="font-serif text-5xl md:text-7xl text-charcoal mb-10 leading-[1.1] tracking-tight">
              One-day art <br />
              <span className="text-wood-primary italic font-light">sessions.</span>
            </h2>
            <p className="text-stone-500 font-sans text-lg mb-12 leading-[1.8] max-w-lg italic font-medium">
              Pick up the chisel and feel the wood. We offer workshops and art classes
              for those who wish to understand the patience and soul behind traditional art.
            </p>
            <Link href="/workshops" className="inline-block px-12 py-5 border-2 border-wood-primary text-wood-primary font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-wood-primary hover:text-white transition-all duration-500">
              Book a Session
            </Link>
          </div>
          <div className="order-1 md:order-2 relative aspect-[3/4] md:aspect-square bg-stone-50 shadow-2xl">
            <div className="absolute inset-0 border-[16px] border-stone-50 -m-6 z-0 shadow-lg" />
            <img
              src="/images/instagram_feed.png"
              alt="Workshop Session"
              className="w-full h-full object-cover transition-all duration-1000 grayscale hover:grayscale-0"
            />
          </div>
        </div>
      </section>

      {/* Community / Heritage Section */}
      <section className="py-32 bg-[#fdfaf6] px-6 md:px-12">
        <div className="max-w-7xl mx-auto border-t border-stone-200 pt-32 grid grid-cols-1 md:grid-cols-3 gap-20">
          <div>
            <h4 className="font-serif text-3xl text-wood-primary mb-8 italic tracking-tight">Heritage Driven</h4>
            <p className="text-stone-500 font-sans leading-[1.8] text-sm font-medium">
              Founded and curated by traditional artists of the Bajracharya family, preserving a history that spans generations of master craftsmanship.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-3xl text-wood-primary mb-8 italic tracking-tight">Community Centered</h4>
            <p className="text-stone-500 font-sans leading-[1.8] text-sm font-medium">
              More than just a gallery, it is a meeting place for local artists and art lovers to exchange ideas and share the weight of tradition.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-3xl text-wood-primary mb-8 italic tracking-tight">Quiet Sanctuary</h4>
            <p className="text-stone-500 font-sans leading-[1.8] text-sm font-medium">
              Located in the peaceful area of Dhumbharahi, we offer an environment perfect for deep observation and spiritual connection with art.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
