'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const products = [
  {
    id: 1,
    name: 'Diamond Solitaire Ring',
    price: 4500,
    description: 'A stunning solitaire ring featuring a brilliant-cut diamond set in 18k gold. This timeless piece represents the pinnacle of elegance and sophistication, perfect for marking life\'s most precious moments.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603561596112-0a132b757442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ],
    category: 'Rings',
    metal: 'Gold',
    gemstone: 'Diamond',
    sizes: ['4', '5', '6', '7', '8', '9'],
    details: {
      'Metal': '18k Yellow Gold',
      'Center Stone': '1.5ct Brilliant Cut Diamond',
      'Clarity': 'VS1',
      'Color': 'G-H',
      'Total Weight': '3.2 grams',
    },
  },
  {
    id: 2,
    name: 'Pearl Drop Necklace',
    price: 2800,
    description: 'An elegant pearl drop necklace featuring lustrous South Sea pearls accented with diamonds. This piece combines classic beauty with modern sophistication for a truly timeless accessory.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ],
    category: 'Necklaces',
    metal: 'Gold',
    gemstone: 'Pearl',
    sizes: ['16"', '18"', '20"'],
    details: {
      'Metal': '18k Yellow Gold',
      'Pearls': 'South Sea Pearls',
      'Pearl Size': '10-12mm',
      'Accent Diamonds': '0.25ct',
      'Chain Length': 'Adjustable',
    },
  },
  {
    id: 3,
    name: 'Gold Tennis Bracelet',
    price: 3200,
    description: 'A magnificent tennis bracelet featuring brilliant-cut diamonds set in lustrous yellow gold. This iconic design embodies refined luxury and timeless elegance.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ],
    category: 'Bracelets',
    metal: 'Gold',
    gemstone: 'Diamond',
    sizes: ['6"', '6.5"', '7"', '7.5"'],
    details: {
      'Metal': '18k Yellow Gold',
      'Total Diamonds': '3.0ct',
      'Diamond Cut': 'Round Brilliant',
      'Clasp': 'Hidden Clasp with Safety',
      'Total Weight': '12 grams',
    },
  },
  {
    id: 4,
    name: 'Sapphire Earrings',
    price: 1950,
    description: 'Stunning sapphire drop earrings set in white gold with diamond accents. These elegant earrings add a touch of royal blue sophistication to any ensemble.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588444650733-d0bbd4a5a1de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ],
    category: 'Earrings',
    metal: 'White Gold',
    gemstone: 'Sapphire',
    sizes: [],
    details: {
      'Metal': '18k White Gold',
      'Sapphires': '2.0ct Total Weight',
      'Accent Diamonds': '0.5ct',
      'Closure': 'Post with Friction Back',
      'Drop Length': '1.5 inches',
    },
  },
];

const similarProducts = [
  {
    id: 5,
    name: 'Vintage Diamond Ring',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Ruby Pendant Necklace',
    price: 3400,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Emerald Stud Earrings',
    price: 2750,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Diamond Hoop Earrings',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1588444650733-d0bbd4a5a1de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === parseInt(params.id)) || products[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="mb-8 font-sans text-sm">
            <Link href="/" className="text-gray-500 hover:text-gold transition-colors">
              Home
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/shop" className="text-gray-500 hover:text-gold transition-colors">
              Shop
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-black">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="relative aspect-square bg-white shadow-lg mb-4 overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white shadow-md overflow-hidden transition-all ${
                      selectedImage === index ? 'ring-2 ring-gold' : 'hover:ring-1 hover:ring-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-gold font-sans text-sm tracking-[0.3em] uppercase mb-2">
                {product.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-black mb-4 font-[family-name:var(--font-playfair)]">
                {product.name}
              </h1>
              <p className="text-3xl text-gold font-sans mb-6">
                ${product.price.toLocaleString()}
              </p>

              <p className="text-gray-600 font-sans leading-relaxed mb-8">
                {product.description}
              </p>

              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black mb-3 font-sans">
                    Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border font-sans text-sm transition-all ${
                          selectedSize === size
                            ? 'border-gold bg-gold text-black'
                            : 'border-gray-300 text-gray-700 hover:border-gold'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm font-medium text-black mb-3 font-sans">
                  Quantity
                </label>
                <div className="flex items-center border border-gray-300 w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-700 hover:text-gold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-sans">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-700 hover:text-gold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex-1 py-4 bg-gold text-black font-sans text-sm tracking-widest uppercase hover:bg-gold-light transition-colors">
                  Add to Cart
                </button>
                <button className="flex-1 py-4 border border-gold text-gold font-sans text-sm tracking-widest uppercase hover:bg-gold hover:text-black transition-colors">
                  Add to Wishlist
                </button>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-lg font-semibold text-black mb-4 font-[family-name:var(--font-playfair)]">
                  Product Details
                </h3>
                <dl className="space-y-2">
                  {Object.entries(product.details).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600 font-sans text-sm">{key}</dt>
                      <dd className="text-black font-sans text-sm font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-gray-600 font-sans text-sm">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 font-sans text-sm">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Certificate of Authenticity</span>
                </div>
              </div>
            </div>
          </div>

          <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-black font-[family-name:var(--font-playfair)]">
                You May Also Like
              </h2>
              <div className="w-24 h-0.5 bg-gold mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((item) => (
                <Link
                  href={`/product/${item.id}`}
                  key={item.id}
                  className="group bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-black mb-2 font-[family-name:var(--font-playfair)] group-hover:text-gold-dark transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-gold font-sans">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
