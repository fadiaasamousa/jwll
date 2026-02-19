'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const allProducts = [
  {
    id: 1,
    name: 'Diamond Solitaire Ring',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'rings',
    metal: 'gold',
    gemstone: 'diamond',
  },
  {
    id: 2,
    name: 'Pearl Drop Necklace',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'necklaces',
    metal: 'gold',
    gemstone: 'pearl',
  },
  {
    id: 3,
    name: 'Gold Tennis Bracelet',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'bracelets',
    metal: 'gold',
    gemstone: 'diamond',
  },
  {
    id: 4,
    name: 'Sapphire Earrings',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'earrings',
    metal: 'white-gold',
    gemstone: 'sapphire',
  },
  {
    id: 5,
    name: 'Vintage Diamond Ring',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'rings',
    metal: 'platinum',
    gemstone: 'diamond',
  },
  {
    id: 6,
    name: 'Ruby Pendant Necklace',
    price: 3400,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'necklaces',
    metal: 'gold',
    gemstone: 'ruby',
  },
  {
    id: 7,
    name: 'Silver Chain Bracelet',
    price: 890,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'bracelets',
    metal: 'silver',
    gemstone: 'none',
  },
  {
    id: 8,
    name: 'Emerald Stud Earrings',
    price: 2750,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'earrings',
    metal: 'gold',
    gemstone: 'emerald',
  },
  {
    id: 9,
    name: 'Platinum Wedding Band',
    price: 3800,
    image: 'https://images.unsplash.com/photo-1603561596112-0a132b757442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'rings',
    metal: 'platinum',
    gemstone: 'none',
  },
  {
    id: 10,
    name: 'Diamond Hoop Earrings',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1588444650733-d0bbd4a5a1de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'earrings',
    metal: 'gold',
    gemstone: 'diamond',
  },
  {
    id: 11,
    name: 'Layered Gold Necklace',
    price: 1650,
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'necklaces',
    metal: 'gold',
    gemstone: 'none',
  },
  {
    id: 12,
    name: 'Charm Bracelet',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'bracelets',
    metal: 'gold',
    gemstone: 'diamond',
  },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'rings', label: 'Rings' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'bracelets', label: 'Bracelets' },
  { id: 'earrings', label: 'Earrings' },
];

const metals = [
  { id: 'all', label: 'All Metals' },
  { id: 'gold', label: 'Gold' },
  { id: 'white-gold', label: 'White Gold' },
  { id: 'silver', label: 'Silver' },
  { id: 'platinum', label: 'Platinum' },
];

const gemstones = [
  { id: 'all', label: 'All Gemstones' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'ruby', label: 'Ruby' },
  { id: 'sapphire', label: 'Sapphire' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'pearl', label: 'Pearl' },
  { id: 'none', label: 'No Gemstone' },
];

const priceRanges = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-1000', label: 'Under $1,000', min: 0, max: 1000 },
  { id: '1000-2500', label: '$1,000 - $2,500', min: 1000, max: 2500 },
  { id: '2500-5000', label: '$2,500 - $5,000', min: 2500, max: 5000 },
  { id: 'over-5000', label: 'Over $5,000', min: 5000, max: Infinity },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMetal, setSelectedMetal] = useState('all');
  const [selectedGemstone, setSelectedGemstone] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
    if (selectedMetal !== 'all' && product.metal !== selectedMetal) return false;
    if (selectedGemstone !== 'all' && product.gemstone !== selectedGemstone) return false;
    const priceRange = priceRanges.find((r) => r.id === selectedPriceRange);
    if (priceRange && (product.price < priceRange.min || product.price > priceRange.max)) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-ivory">
        <div className="bg-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-ivory font-[family-name:var(--font-playfair)]">
              Our Collection
            </h1>
            <p className="text-gray-400 font-sans mt-4">
              Discover exquisite pieces crafted with precision and passion
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white p-6 shadow-lg sticky top-24">
                <h3 className="text-lg font-semibold text-black mb-6 font-[family-name:var(--font-playfair)]">
                  Filters
                </h3>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-sm font-sans focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    Metal
                  </label>
                  <select
                    value={selectedMetal}
                    onChange={(e) => setSelectedMetal(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-sm font-sans focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  >
                    {metals.map((metal) => (
                      <option key={metal.id} value={metal.id}>
                        {metal.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    Gemstone
                  </label>
                  <select
                    value={selectedGemstone}
                    onChange={(e) => setSelectedGemstone(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-sm font-sans focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  >
                    {gemstones.map((gem) => (
                      <option key={gem.id} value={gem.id}>
                        {gem.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    Price Range
                  </label>
                  <select
                    value={selectedPriceRange}
                    onChange={(e) => setSelectedPriceRange(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-sm font-sans focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  >
                    {priceRanges.map((range) => (
                      <option key={range.id} value={range.id}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedMetal('all');
                    setSelectedGemstone('all');
                    setSelectedPriceRange('all');
                  }}
                  className="w-full py-2 text-sm font-sans text-gold border border-gold hover:bg-gold hover:text-black transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </aside>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <p className="text-gray-600 font-sans">
                  Showing {sortedProducts.length} products
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 p-2 text-sm font-sans focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <Link
                    href={`/product/${product.id}`}
                    key={product.id}
                    className="group bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                    </div>
                    <div className="p-4">
                      <p className="text-gray-500 font-sans text-xs tracking-widest uppercase mb-1">
                        {product.category}
                      </p>
                      <h3 className="text-lg font-semibold text-black mb-2 font-[family-name:var(--font-playfair)] group-hover:text-gold-dark transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gold font-sans text-lg">
                        ${product.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-500 font-sans text-lg">
                    No products match your selected filters.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedMetal('all');
                      setSelectedGemstone('all');
                      setSelectedPriceRange('all');
                    }}
                    className="mt-4 text-gold font-sans text-sm hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
