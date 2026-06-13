/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Leaf, Award, MapPin, Sparkles, Building2 } from 'lucide-react';
import { RESORT_INFO } from '../data';

export default function About() {
  return (
    <section id="about" className="py-20 bg-emerald-beige/40 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Card Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story Card (6 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-sm font-mono font-bold tracking-[0.2em] text-luxury-gold uppercase block">
                ABOUT OUR SANCTUARY
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark leading-tight">
                Where Immaculate Design Meets Complete Serenity
              </h2>
              <div className="w-20 h-1 bg-luxury-gold rounded-full my-4" />
            </div>

            <p className="text-base text-gray-700 font-sans leading-relaxed">
              Located in Bhagod, Valsad, Gujarat, <span className="font-bold text-resort-green">{RESORT_INFO.name}</span> offers an peerless retreat designed to align the soul with nature. Spanning magnificent landscaped greens client-friendly setups, we operate under our core philosophy: <span className="italic text-luxury-gold font-serif font-medium">"The Lush Green Life of Luxury"</span>.
            </p>

            <p className="text-base text-gray-700 font-sans leading-relaxed">
              Our architectural design is highly modern, featuring high-timber vaulted roofs, elegant linear water fountains with river-pebbles, and a beautiful central mirror pond that serves as a quiet relaxation space for families. 
            </p>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4" id="metrics-cards">
              <div className="p-4 bg-white rounded-xl border border-luxury-gold/15 shadow-xs text-center" id="stat-green">
                <span className="block text-3xl font-serif font-bold text-resort-green">{RESORT_INFO.roomsCount}</span>
                <span className="text-xs font-mono font-medium text-gray-500 uppercase tracking-wider block mt-1">
                  Luxury Suites
                </span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-luxury-gold/15 shadow-xs text-center" id="stat-amenities">
                <span className="block text-3xl font-serif font-bold text-resort-green">{RESORT_INFO.amenitiesCount}</span>
                <span className="text-xs font-mono font-medium text-gray-500 uppercase tracking-wider block mt-1">
                  Active Facilities
                </span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-luxury-gold/15 shadow-xs text-center col-span-2 sm:col-span-1" id="stat-location">
                <span className="block text-3xl font-serif font-bold text-luxury-gold">100%</span>
                <span className="text-xs font-mono font-medium text-gray-500 uppercase tracking-wider block mt-1">
                  Lush Nature
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Composite Card (5 cols) */}
          <div className="lg:col-span-5 relative" id="about-photo-composite">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] max-w-sm mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=85" 
                alt="Unique Resort Entrance Lobby" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Dynamic Badge overlay */}
              <div className="absolute top-4 left-4 bg-resort-green-dark/85 backdrop-blur-xs text-white p-4 rounded-xl border border-luxury-gold/20 flex flex-col items-center">
                <Award className="w-6 h-6 text-luxury-gold mb-1" />
                <span className="text-xl font-serif font-bold text-luxury-gold">Rating 5.0</span>
                <span className="text-[10px] uppercase font-mono tracking-wider text-white/80">Valsad Destination</span>
              </div>

              {/* Location Badge overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs text-resort-green-dark p-4 rounded-xl shadow-lg border border-luxury-gold/20">
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-bold text-xs"> Bhagod, Valsad</h4>
                    <p className="text-[10px] text-gray-500 mt-1 leading-snug">
                      Next to MANAV SEVA TRUST, Gujarat 396020
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent gold circle frame behind the main photo */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 rounded-full border-4 border-luxury-gold/20 hidden sm:block" />
            <div className="absolute -z-10 -top-6 -left-6 w-48 h-48 rounded-full bg-resort-green/5 hidden sm:block" />
          </div>

        </div>

        {/* Philosophy Card Layout Section with 3 icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16" id="philosophy-cards">
          
          <div className="luxury-card p-8 bg-white" id="card-eco">
            <div className="w-12 h-12 rounded-xl bg-resort-green/10 flex items-center justify-center text-resort-green mb-6 border border-resort-green/15">
              <Leaf className="w-6 h-6 text-luxury-gold" />
            </div>
            <h3 className="text-xl font-serif font-bold text-resort-green-dark mb-3">
              Lush Green Spaces
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              Our location is styled with tall native trees, open-air garden pathways, and spacious seating. Ideal for early morning yoga or twilight romantic walks.
            </p>
          </div>

          <div className="luxury-card p-8 bg-white" id="card-service">
            <div className="w-12 h-12 rounded-xl bg-resort-green/10 flex items-center justify-center text-resort-green mb-6 border border-resort-green/15">
              <Sparkles className="w-6 h-6 text-luxury-gold" />
            </div>
            <h3 className="text-xl font-serif font-bold text-resort-green-dark mb-3">
              Bespoke Hospitality
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              From our custom swan towel arts in high suites to concierge-accompanied walks, we treat every customer with elite Indian hospitality standards.
            </p>
          </div>

          <div className="luxury-card p-8 bg-white" id="card-community">
            <div className="w-12 h-12 rounded-xl bg-resort-green/10 flex items-center justify-center text-resort-green mb-6 border border-resort-green/15">
              <Building2 className="w-6 h-6 text-luxury-gold" />
            </div>
            <h3 className="text-xl font-serif font-bold text-resort-green-dark mb-3">
              Local Grounding
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              Proudly supporting the Bhagod community next to Manav Seva Trust. We source our restaurant's fresh milk, saffron and organic mangos from high-quality local farms in Valsad.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
