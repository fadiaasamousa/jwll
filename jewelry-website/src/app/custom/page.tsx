'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const pieceTypes = [
  { id: 'ring', label: 'Ring', icon: '💍' },
  { id: 'necklace', label: 'Necklace', icon: '📿' },
  { id: 'bracelet', label: 'Bracelet', icon: '⭕' },
  { id: 'earrings', label: 'Earrings', icon: '✨' },
];

const metals = [
  { id: 'yellow-gold', label: 'Yellow Gold', color: '#FFD700' },
  { id: 'white-gold', label: 'White Gold', color: '#E8E8E8' },
  { id: 'rose-gold', label: 'Rose Gold', color: '#B76E79' },
  { id: 'platinum', label: 'Platinum', color: '#E5E4E2' },
  { id: 'silver', label: 'Sterling Silver', color: '#C0C0C0' },
];

const gemstones = [
  { id: 'diamond', label: 'Diamond', color: '#FFFFFF' },
  { id: 'ruby', label: 'Ruby', color: '#E0115F' },
  { id: 'sapphire', label: 'Sapphire', color: '#0F52BA' },
  { id: 'emerald', label: 'Emerald', color: '#50C878' },
  { id: 'amethyst', label: 'Amethyst', color: '#9966CC' },
  { id: 'pearl', label: 'Pearl', color: '#FDEEF4' },
  { id: 'none', label: 'No Gemstone', color: 'transparent' },
];

const ringStyles = [
  { id: 'solitaire', label: 'Solitaire' },
  { id: 'halo', label: 'Halo' },
  { id: 'three-stone', label: 'Three Stone' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'channel-set', label: 'Channel Set' },
];

export default function CustomDesignPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pieceType: '',
    metal: '',
    gemstone: '',
    style: '',
    ringSize: '',
    budget: '',
    name: '',
    email: '',
    phone: '',
    description: '',
    inspiration: null as File | null,
  });

  const updateFormData = (field: string, value: string | File) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      updateFormData('inspiration', e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your custom design request! Our team will contact you within 24-48 hours.');
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.pieceType !== '';
      case 2:
        return formData.metal !== '';
      case 3:
        return formData.gemstone !== '';
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-ivory">
        <div className="bg-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-ivory font-[family-name:var(--font-playfair)]">
              Custom Design
            </h1>
            <p className="text-gray-400 font-sans mt-4">
              Create your perfect piece with our bespoke design service
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-sans text-sm ${
                          s <= step
                            ? 'bg-gold text-black'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`w-12 md:w-20 h-1 ${
                            s < step ? 'bg-gold' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs font-sans text-gray-500">
                  <span>Type</span>
                  <span>Metal</span>
                  <span>Gemstone</span>
                  <span>Details</span>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-black mb-6 font-[family-name:var(--font-playfair)]">
                      Choose Your Piece Type
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                      {pieceTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => updateFormData('pieceType', type.id)}
                          className={`p-6 border-2 transition-all ${
                            formData.pieceType === type.id
                              ? 'border-gold bg-gold/5'
                              : 'border-gray-200 hover:border-gold/50'
                          }`}
                        >
                          <span className="text-4xl block mb-2">{type.icon}</span>
                          <span className="font-sans text-sm font-medium">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-black mb-6 font-[family-name:var(--font-playfair)]">
                      Select Your Metal
                    </h2>
                    <div className="space-y-3">
                      {metals.map((metal) => (
                        <button
                          key={metal.id}
                          type="button"
                          onClick={() => updateFormData('metal', metal.id)}
                          className={`w-full p-4 border-2 flex items-center space-x-4 transition-all ${
                            formData.metal === metal.id
                              ? 'border-gold bg-gold/5'
                              : 'border-gray-200 hover:border-gold/50'
                          }`}
                        >
                          <div
                            className="w-8 h-8 rounded-full border border-gray-300"
                            style={{ backgroundColor: metal.color }}
                          />
                          <span className="font-sans text-sm font-medium">{metal.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-black mb-6 font-[family-name:var(--font-playfair)]">
                      Choose Your Gemstone
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                      {gemstones.map((gem) => (
                        <button
                          key={gem.id}
                          type="button"
                          onClick={() => updateFormData('gemstone', gem.id)}
                          className={`p-4 border-2 flex items-center space-x-3 transition-all ${
                            formData.gemstone === gem.id
                              ? 'border-gold bg-gold/5'
                              : 'border-gray-200 hover:border-gold/50'
                          }`}
                        >
                          <div
                            className="w-6 h-6 rounded-full border border-gray-300"
                            style={{ backgroundColor: gem.color }}
                          />
                          <span className="font-sans text-sm font-medium">{gem.label}</span>
                        </button>
                      ))}
                    </div>

                    {formData.pieceType === 'ring' && (
                      <div className="mt-8">
                        <h3 className="text-lg font-semibold text-black mb-4 font-[family-name:var(--font-playfair)]">
                          Ring Style
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {ringStyles.map((style) => (
                            <button
                              key={style.id}
                              type="button"
                              onClick={() => updateFormData('style', style.id)}
                              className={`p-3 border-2 transition-all ${
                                formData.style === style.id
                                  ? 'border-gold bg-gold/5'
                                  : 'border-gray-200 hover:border-gold/50'
                              }`}
                            >
                              <span className="font-sans text-sm">{style.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-black mb-6 font-[family-name:var(--font-playfair)]">
                      Your Details
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => updateFormData('name', e.target.value)}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => updateFormData('email', e.target.value)}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans"
                          placeholder="Enter your email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateFormData('phone', e.target.value)}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Ring Size (if applicable)
                        </label>
                        <select
                          value={formData.ringSize}
                          onChange={(e) => updateFormData('ringSize', e.target.value)}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans"
                        >
                          <option value="">Select size</option>
                          {[3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].map((size) => (
                            <option key={size} value={size}>
                              US Size {size}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Budget Range
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => updateFormData('budget', e.target.value)}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans"
                        >
                          <option value="">Select budget</option>
                          <option value="1000-2500">$1,000 - $2,500</option>
                          <option value="2500-5000">$2,500 - $5,000</option>
                          <option value="5000-10000">$5,000 - $10,000</option>
                          <option value="10000-25000">$10,000 - $25,000</option>
                          <option value="25000+">$25,000+</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Describe Your Vision
                        </label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => updateFormData('description', e.target.value)}
                          rows={4}
                          className="w-full p-3 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none font-sans resize-none"
                          placeholder="Tell us about your dream piece..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2 font-sans">
                          Upload Inspiration (optional)
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="w-full p-3 border border-gray-300 font-sans text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="px-8 py-3 border border-black text-black font-sans text-sm tracking-widest uppercase hover:bg-black hover:text-ivory transition-colors"
                    >
                      Back
                    </button>
                  )}
                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step + 1)}
                      disabled={!isStepValid()}
                      className={`ml-auto px-8 py-3 font-sans text-sm tracking-widest uppercase transition-colors ${
                        isStepValid()
                          ? 'bg-gold text-black hover:bg-gold-light'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="ml-auto px-8 py-3 bg-gold text-black font-sans text-sm tracking-widest uppercase hover:bg-gold-light transition-colors"
                    >
                      Submit Request
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-white shadow-xl p-8">
                <h3 className="text-xl font-bold text-black mb-6 font-[family-name:var(--font-playfair)]">
                  Your Design Preview
                </h3>
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">
                      {pieceTypes.find((t) => t.id === formData.pieceType)?.icon || '💎'}
                    </div>
                    <div className="flex justify-center space-x-2 mb-4">
                      {formData.metal && (
                        <div
                          className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                          style={{ backgroundColor: metals.find((m) => m.id === formData.metal)?.color }}
                        />
                      )}
                      {formData.gemstone && formData.gemstone !== 'none' && (
                        <div
                          className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                          style={{ backgroundColor: gemstones.find((g) => g.id === formData.gemstone)?.color }}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm font-sans">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Piece Type:</span>
                    <span className="text-black font-medium">
                      {pieceTypes.find((t) => t.id === formData.pieceType)?.label || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Metal:</span>
                    <span className="text-black font-medium">
                      {metals.find((m) => m.id === formData.metal)?.label || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Gemstone:</span>
                    <span className="text-black font-medium">
                      {gemstones.find((g) => g.id === formData.gemstone)?.label || 'Not selected'}
                    </span>
                  </div>
                  {formData.style && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Style:</span>
                      <span className="text-black font-medium">
                        {ringStyles.find((s) => s.id === formData.style)?.label}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-gold mb-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-sans text-sm">Custom Design Process</span>
                  </div>
                  <ul className="space-y-2 text-sm font-sans text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">✓</span>
                      <span>Free consultation with our designers</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">✓</span>
                      <span>Detailed 3D rendering of your design</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">✓</span>
                      <span>GIA certified gemstones available</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">✓</span>
                      <span>4-6 weeks production time</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
