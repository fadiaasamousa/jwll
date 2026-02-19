'use client';

import { useState, useEffect } from 'react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'New York, NY',
    rating: 5,
    text: 'The custom engagement ring exceeded all my expectations. The attention to detail and craftsmanship is absolutely stunning. My fiancé was overjoyed!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    product: 'Custom Diamond Ring',
  },
  {
    id: 2,
    name: 'Emily Thompson',
    location: 'Los Angeles, CA',
    rating: 5,
    text: 'I\'ve purchased several pieces from Luxe Jewels and each one has been perfect. The quality is exceptional and the customer service is outstanding.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    product: 'Pearl Necklace Set',
  },
  {
    id: 3,
    name: 'Jennifer Williams',
    location: 'Chicago, IL',
    rating: 5,
    text: 'The tennis bracelet I ordered is absolutely breathtaking. The diamonds sparkle beautifully and the clasp is secure. A truly luxurious experience.',
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    product: 'Diamond Tennis Bracelet',
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-ivory to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold font-sans text-sm tracking-[0.3em] uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black font-[family-name:var(--font-playfair)]">
            What Our Clients Say
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className={`transition-all duration-500 ${
                  index === currentIndex
                    ? 'opacity-100 transform translate-x-0'
                    : 'opacity-0 absolute inset-0 transform translate-x-8'
                }`}
              >
                <div className="bg-white p-8 md:p-12 shadow-xl">
                  <div className="flex justify-center mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-gold"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl text-gray-700 text-center font-sans leading-relaxed mb-8 italic">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <div className="flex flex-col items-center">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-gold"
                    />
                    <div className="text-center">
                      <p className="font-semibold text-black font-[family-name:var(--font-playfair)] text-lg">
                        {review.name}
                      </p>
                      <p className="text-gray-500 font-sans text-sm">
                        {review.location}
                      </p>
                      <p className="text-gold font-sans text-xs tracking-widest uppercase mt-1">
                        {review.product}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-gold w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
