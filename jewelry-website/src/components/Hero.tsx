import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <p className="text-gold font-sans text-sm md:text-base tracking-[0.3em] uppercase mb-6">
          Handcrafted Excellence
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-ivory mb-6 leading-tight font-[family-name:var(--font-playfair)]">
          Discover Unparalleled
          <span className="block text-gold">Elegance</span>
        </h1>
        <p className="text-gray-300 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Each piece tells a story of exceptional craftsmanship and timeless beauty. Create your legacy with our exquisite collection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/shop"
            className="px-10 py-4 bg-gold text-black font-sans text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300 transform hover:scale-105"
          >
            Shop Now
          </Link>
          <Link 
            href="/custom"
            className="px-10 py-4 border border-gold text-gold font-sans text-sm tracking-widest uppercase hover:bg-gold hover:text-black transition-all duration-300"
          >
            Design Your Own
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
