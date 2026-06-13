/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GALLERY_PHOTOS } from '../data';
import { GalleryPhoto } from '../types';
import { LayoutGrid, ZoomIn, ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';

export default function Gallery() {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Spaces' },
    { id: 'lobby', name: 'Lobby & Reception' },
    { id: 'rooms', name: 'Luxury Suites' },
    { id: 'pool', name: 'Jade Pool' },
    { id: 'dining', name: 'Signature Dining' },
    { id: 'outdoors', name: 'Lush Outdoors' }
  ];

  const filteredPhotos = filterCategory === 'all'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(p => p.category === filterCategory);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
    }
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-emerald-beige/40 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-mono font-bold tracking-[0.25em] text-luxury-gold uppercase block mb-3">
            VISUAL TOUR
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark">
            Our Pictorial Gallery
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto my-4 rounded-full" id="gall-line" />
          <p className="text-sm sm:text-md text-gray-500 font-sans max-w-xl mx-auto">
            Glimpse the breathtaking architecture, nature trails, dining venues, and custom setups depicted accurately from our estate grounds.
          </p>

          {/* Category filters */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-8" id="gallery-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 border ${
                  filterCategory === cat.id
                    ? 'bg-resort-green text-white border-resort-green shadow-xs'
                    : 'bg-white text-gray-600 border-gray-100 hover:border-luxury-gold/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Cards Grid (Masonry / Flex height cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center justify-items-center items-stretch" id="gallery-grid">
          {filteredPhotos.map((photo, index) => {
            // Find global index in all photos array to keep lightbox aligned
            const globalIndex = GALLERY_PHOTOS.findIndex(p => p.id === photo.id);
            return (
              <div
                key={photo.id}
                onClick={() => setLightboxIndex(globalIndex)}
                className="luxury-card overflow-hidden bg-white cursor-pointer group flex flex-col w-full max-w-sm hover:border-luxury-gold"
                id={`gallery-item-${photo.id}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-resort-green scale-75 group-hover:scale-100 transition-transform duration-300 shadow-md">
                      <ZoomIn className="w-5 h-5 text-luxury-gold" />
                    </div>
                  </div>
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/95 text-resort-green-dark text-[9px] font-mono tracking-widest uppercase font-bold px-2 py-1 rounded-md border border-luxury-gold/15 shadow-sm z-20">
                    {photo.category}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-center gap-2 mb-2">
                    <h3 className="text-md sm:text-lg font-serif font-bold text-resort-green-dark font-semibold line-clamp-1">
                      {photo.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-luxury-gold shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed line-clamp-2">
                    {photo.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Lightbox Component */}
        {lightboxIndex !== null && (
          <div 
            className="fixed inset-0 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 z-50 transition-all select-none"
            onClick={() => setLightboxIndex(null)}
            id="lightbox-overlay"
          >
            {/* Top Close Controls */}
            <div className="flex justify-between items-center text-white p-2">
              <span className="text-xs font-mono text-gray-400">
                Photo {lightboxIndex + 1} of {GALLERY_PHOTOS.length} — Unique Resort & Lifestyle
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 hover:bg-white/10 rounded-full text-white transition-all outline-none"
                title="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Middle Swipe Layout */}
            <div className="flex-grow flex items-center justify-between gap-4 max-w-5xl mx-auto w-full relative">
              
              {/* Prev Button */}
              <button
                onClick={handlePrevPhoto}
                className="p-3 bg-white/5 hover:bg-white/12 border border-white/10 rounded-full text-white transition-all cursor-pointer hidden sm:block"
                title="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Photo Card container */}
              <div 
                className="flex-grow flex flex-col items-center justify-center max-h-[70vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={GALLERY_PHOTOS[lightboxIndex].image}
                  alt={GALLERY_PHOTOS[lightboxIndex].title}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNextPhoto}
                className="p-3 bg-white/5 hover:bg-white/12 border border-white/10 rounded-full text-white transition-all cursor-pointer hidden sm:block"
                title="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption detail block */}
            <div 
              className="max-w-2xl mx-auto w-full bg-white/5 backdrop-blur-xs p-5 rounded-2xl border border-white/10 text-center mb-8 flex flex-col gap-1 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[10px] font-mono tracking-widest text-luxury-gold uppercase font-bold">
                {GALLERY_PHOTOS[lightboxIndex].category} collection
              </span>
              <h3 className="text-lg sm:text-xl font-serif text-white font-bold">
                {GALLERY_PHOTOS[lightboxIndex].title}
              </h3>
              <p className="text-xs text-gray-350 font-sans max-w-lg mt-1 select-text">
                {GALLERY_PHOTOS[lightboxIndex].description}
              </p>
              
              {/* Mobile Swipe Buttons bottom placeholder */}
              <div className="flex sm:hidden gap-6 mt-4">
                <button
                  onClick={handlePrevPhoto}
                  className="px-4 py-2 bg-white/10 rounded-lg text-white text-xs font-mono font-bold"
                >
                  ◀ Prev
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="px-4 py-2 bg-white/10 rounded-lg text-white text-xs font-mono font-bold"
                >
                  Next ▶
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
