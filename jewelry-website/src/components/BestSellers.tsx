import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Diamond Solitaire Ring',
    price: '$4,500',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Rings',
  },
  {
    id: 2,
    name: 'Pearl Drop Necklace',
    price: '$2,800',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Necklaces',
  },
  {
    id: 3,
    name: 'Gold Tennis Bracelet',
    price: '$3,200',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Bracelets',
  },
  {
    id: 4,
    name: 'Sapphire Earrings',
    price: '$1,950',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Earrings',
  },
];

export default function BestSellers() {
  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold font-sans text-sm tracking-[0.3em] uppercase mb-4">
            Curated Selection
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black font-[family-name:var(--font-playfair)]">
            Best Sellers
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Link 
              href={`/product/${product.id}`}
              key={product.id}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden bg-gray-100 aspect-square mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-6 py-2 bg-gold text-black font-sans text-xs tracking-widest uppercase">
                    View Details
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-gray-500 font-sans text-xs tracking-widest uppercase mb-1">
                  {product.category}
                </p>
                <h3 className="text-lg font-semibold text-black mb-2 font-[family-name:var(--font-playfair)] group-hover:text-gold-dark transition-colors">
                  {product.name}
                </h3>
                <p className="text-gold font-sans text-lg">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center space-x-2 text-black font-sans text-sm tracking-widest uppercase hover:text-gold transition-colors duration-300 border-b border-black hover:border-gold pb-1"
          >
            <span>View All Products</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
