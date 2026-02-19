import Link from 'next/link';

const collections = [
  {
    id: 'rings',
    name: 'Rings',
    description: 'Symbol of eternal love and commitment',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    description: 'Elegant pieces for every occasion',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    description: 'Wrist adornments of distinction',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'earrings',
    name: 'Earrings',
    description: 'Timeless elegance for every style',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold font-sans text-sm tracking-[0.3em] uppercase mb-4">
            Explore Our
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ivory font-[family-name:var(--font-playfair)]">
            Collections
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((collection, index) => (
            <Link
              href={`/shop?category=${collection.id}`}
              key={collection.id}
              className="group relative overflow-hidden aspect-[4/3] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-2xl md:text-3xl font-bold text-ivory mb-2 font-[family-name:var(--font-playfair)] group-hover:text-gold transition-colors duration-300">
                  {collection.name}
                </h3>
                <p className="text-gray-400 font-sans text-sm mb-4">
                  {collection.description}
                </p>
                <span className="inline-flex items-center space-x-2 text-gold font-sans text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <span>Shop Collection</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
