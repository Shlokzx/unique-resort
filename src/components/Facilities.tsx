/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FACILITIES } from '../data';
import { Facility } from '../types';
import * as Icons from 'lucide-react';

export default function Facilities() {
  const [activeFacility, setActiveFacility] = useState<Facility | null>(null);

  // Dynamic Icon Renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) return <Icons.Sparkles className="w-5 h-5 text-luxury-gold" />;
    return <IconComponent className="w-5 h-5 text-luxury-gold" />;
  };

  return (
    <section id="facilities" className="py-20 bg-emerald-beige/40 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-mono font-bold tracking-[0.25em] text-luxury-gold uppercase block mb-3">
            AMENITIES & EXPERIENCES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark">
            World-Class Resort Facilities
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto my-4 rounded-full" id="fac-line" />
          <p className="text-sm sm:text-md text-gray-500 font-sans max-w-xl mx-auto">
            Discover a peerless array of spaces crafted to energize your mind and body during your luxury stay.
          </p>
        </div>

        {/* Facilities Bento / Grid Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center justify-items-center items-stretch" id="facilities-cards-container">
          {FACILITIES.map((facility) => (
            <div
              key={facility.id}
              onClick={() => setActiveFacility(facility)}
              className="luxury-card overflow-hidden bg-white cursor-pointer group flex flex-col h-full w-full max-w-sm hover:border-resort-green/35"
              id={`facility-card-${facility.id}`}
            >
              {/* Photo background */}
              <div className="relative aspect-video w-full overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro Icon Badge */}
                <div className="absolute bottom-4 left-4 bg-white p-2.5 rounded-xl border border-luxury-gold/20 shadow-md flex items-center justify-center z-20">
                  {renderIcon(facility.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-[10px] font-mono text-luxury-gold font-bold uppercase tracking-widest block mb-1">
                  Active {facility.timing.split(' ')[0]}
                </span>
                <h3 className="text-xl font-serif font-bold text-resort-green-dark mb-2 group-hover:text-luxury-gold transition duration-200">
                  {facility.name}
                </h3>
                <p className="text-xs text-gray-500 font-mono mb-4 text-resort-green/80 flex items-center gap-1">
                  <Icons.Clock className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>{facility.timing}</span>
                </p>
                <p className="text-sm text-gray-650 leading-relaxed font-sans mb-6 line-clamp-2">
                  {facility.description}
                </p>

                {/* Highlight banner in card footer */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-sans font-semibold text-gray-800 line-clamp-1 italic">
                    ⭐ {facility.highlight}
                  </span>
                  <span className="text-xs font-mono font-bold text-resort-green group-hover:text-luxury-gold transition-colors flex items-center gap-1 shrink-0 ml-2">
                    Details <Icons.ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Window for Facility Detail View */}
        {activeFacility && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all">
            <div className="bg-white rounded-2xl overflow-hidden max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-luxury-gold/25" id="facility-detail-popup">
              <div className="relative aspect-video">
                <img
                  src={activeFacility.image}
                  alt={activeFacility.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setActiveFacility(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/8 w-8 h-8 rounded-full flex items-center justify-center text-white"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-emerald-beige rounded-lg border border-luxury-gold/25 text-resort-green shadow-xs">
                    {renderIcon(activeFacility.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-luxury-gold tracking-widest uppercase block">FACILITY INSIGHT</span>
                    <h3 className="text-2xl font-serif font-bold text-resort-green-dark">{activeFacility.name}</h3>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gray-100 my-4" />

                <p className="text-sm text-gray-700 leading-relaxed mb-6 font-sans">
                  {activeFacility.description}
                </p>

                <div className="grid grid-cols-2 gap-4 bg-emerald-beige p-3.5 rounded-xl text-xs font-mono mb-6">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Timing</span>
                    <span className="font-semibold text-resort-green-dark mt-0.5 block">{activeFacility.timing}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Privilege Highlight</span>
                    <span className="font-semibold text-resort-green-dark mt-0.5 block">{activeFacility.highlight}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveFacility(null)}
                    className="w-1/3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 text-xs font-bold font-mono text-gray-500 transition-all text-center"
                  >
                    Go Back
                  </button>
                  <button
                    onClick={() => {
                      setActiveFacility(null);
                      const bookingForm = document.querySelector('#booking');
                      if (bookingForm) {
                        bookingForm.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="flex-grow py-3 bg-resort-green hover:bg-resort-green-light text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md text-center"
                  >
                    Book A Stay Experience
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
