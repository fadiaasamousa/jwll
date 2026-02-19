'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl md:text-3xl font-bold text-gold tracking-wider font-[family-name:var(--font-playfair)]">
              LUXE JEWELS
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase">
              Home
            </Link>
            <Link href="/shop" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase">
              Shop
            </Link>
            <Link href="/custom" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase">
              Custom Design
            </Link>
            <Link href="/#collections" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase">
              Collections
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button className="text-ivory hover:text-gold transition-colors duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="text-ivory hover:text-gold transition-colors duration-300 relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-gold text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-sans">
                0
              </span>
            </button>
          </div>

          <button
            className="md:hidden text-ivory hover:text-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gold/20 animate-fade-in-up">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/shop" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase" onClick={() => setIsMenuOpen(false)}>
                Shop
              </Link>
              <Link href="/custom" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase" onClick={() => setIsMenuOpen(false)}>
                Custom Design
              </Link>
              <Link href="/#collections" className="text-ivory hover:text-gold transition-colors duration-300 font-sans text-sm tracking-widest uppercase" onClick={() => setIsMenuOpen(false)}>
                Collections
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
