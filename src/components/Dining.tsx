/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { ChefHat, Coffee, IceCream, Compass } from 'lucide-react';

export default function Dining() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'breakfast' | 'main' | 'desserts' | 'garden-beverages'>('all');

  const categories = [
    { id: 'all', name: 'All Specialties' },
    { id: 'breakfast', name: 'Snacks & Starters' },
    { id: 'main', name: 'Heritage Mains' },
    { id: 'desserts', name: 'Desserts & Sweets' },
    { id: 'garden-beverages', name: 'Garden Brews' }
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="dining" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-mono font-bold tracking-[0.25em] text-luxury-gold uppercase block mb-3">
            FINE DINING EXPERIENCES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark">
            Taste of Sophisticated Luxury
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto my-4 rounded-full" id="dining-sep" />
          <p className="text-sm sm:text-md text-gray-500 font-sans max-w-xl mx-auto">
            Enjoy progressive Indian cuisine and rich Gujrati heritage dishes prepared by master chefs under beautiful structural custom chandeliers.
          </p>

          {/* Dining menu category selectors */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-8 border-b border-gray-100 pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 ${
                  activeCategory === cat.id
                    ? 'border-luxury-gold text-resort-green'
                    : 'border-transparent text-gray-400 hover:text-gray-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Layout Grid: Left Menu listing, Right Atmosphere Display card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Menu Items listing (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4" id="menu-items-cards-container">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className="p-5 rounded-2xl bg-emerald-beige/30 hover:bg-emerald-beige/60 border border-luxury-gold/10 transition-all flex flex-col justify-between"
                id={`menu-item-${item.id}`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-lg font-serif font-bold text-resort-green-dark font-semibold">
                      {item.name}
                    </h3>
                    <span className="text-sm font-mono font-bold text-resort-green shrink-0">{item.price}</span>
                  </div>

                  {item.tag && (
                    <span className="inline-block text-[9px] font-mono tracking-wider font-semibold text-luxury-gold uppercase bg-luxury-gold/10 px-2 py-0.5 rounded-md mb-3">
                      {item.tag}
                    </span>
                  )}

                  <p className="text-xs text-gray-600 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Aesthetic Atmosphere Highlight Card (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="luxury-card overflow-hidden bg-white border border-gray-100" id="dining-atmosphere-card">
              <div className="relative aspect-square sm:aspect-video lg:aspect-[4/5] overflow-hidden">
                <img 
                  src="/src/assets/images/heritage_buffet_courtyards_1781320676704.jpg" 
                  alt="Heritage Buffet and Courtyard Dining" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-resort-green-dark via-resort-green-dark/45 to-transparent flex flex-col justify-end p-8" />
                
                {/* Text overlay over picture */}
                <div className="absolute bottom-6 left-6 right-6 text-white z-20">
                  <div className="flex items-center gap-2 text-luxury-gold font-mono text-xs uppercase mb-2">
                    <ChefHat className="w-5 h-5" />
                    <span>Traditional Kitchens</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2">Heritage Buffet & Courtyards</h3>
                  <p className="text-xs text-white/80 leading-relaxed font-sans">
                    Join us for exquisite dinner setups next to our flowing river fountains, illuminated by high candle stands and warm romantic tree lamps at night.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick reviews card */}
            <div className="p-6 rounded-2xl bg-emerald-beige border border-luxury-gold/15 flex items-start gap-4">
              <span className="text-3xl">☕</span>
              <div>
                <h4 className="font-serif font-bold text-sm text-resort-green-dark">Artisanal Canopy Cafe</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Our Canopy Cafe serves Valsadhi mango rabdi and biological forest mint avocado coolers until 2 AM on our beautiful manicured green lawns.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
