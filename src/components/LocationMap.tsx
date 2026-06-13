/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, Instagram, Clock, Compass, Navigation, Mail } from 'lucide-react';
import { RESORT_INFO } from '../data';

export default function LocationMap() {
  const mapIframeUrl = `https://maps.google.com/maps?q=Unique%2520Resort%2520%2526%2520Lifestyle%252C%2520Bhagod%252C%252520Valsad%252C%2520Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-mono font-bold tracking-[0.25em] text-luxury-gold uppercase block mb-3">
            ESTATE POSITION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark">
            Our Location & Contacts
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto my-4 rounded-full" id="map-line" />
          <p className="text-sm sm:text-md text-gray-500 font-sans max-w-xl mx-auto">
            Easily accessible from major cities in Gujarat and Maharashtra. Located next to the popular Manav Seva Trust monument.
          </p>
        </div>

        {/* Grand Grid Layout container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: interactive Iframe Map Container (7 Columns) */}
          <div className="lg:col-span-7 luxury-card overflow-hidden bg-emerald-beige/40 p-4 border border-luxury-gold/15 flex flex-col min-h-[400px]" id="map-frame-card">
            <div className="flex-grow w-full rounded-xl overflow-hidden relative border border-gray-100 shadow-inner">
              <iframe
                title="Unique Resort & Lifestyle Valsad Location Map"
                src={mapIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="google-maps-embed-iframe"
              />
            </div>
            
            {/* Quick GPS tag below the map */}
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500 font-mono px-2 flex-wrap gap-2">
              <span className="flex items-center gap-1">
                <Compass className="w-4 h-4 text-luxury-gold" />
                <span>GPS: 20.5796° N, 72.9079° E</span>
              </span>
              <a
                href="https://maps.google.com/?q=Unique+Resort+and+Lifestyle+Bhagod+Valsad+Gujarat"
                target="_blank"
                rel="no-referrer"
                className="text-resort-green hover:text-luxury-gold font-bold flex items-center gap-1 active:translate-y-0.5 transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps App</span>
              </a>
            </div>
          </div>

          {/* Right Side: Quick contacts card list (5 columns) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Address & reference card detail */}
            <div className="luxury-card p-6 sm:p-8 bg-white flex flex-col gap-6" id="address-details-card">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-resort-green-dark border-b border-gray-100 pb-4">
                The Estate Contacts
              </h3>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-resort-green/10 rounded-xl text-resort-green border border-resort-green/15 shrink-0">
                  <MapPin className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-wider text-gray-400 uppercase font-semibold">Resort Address</h4>
                  <p className="text-sm text-gray-800 font-sans font-medium mt-1 leading-relaxed">
                    {RESORT_INFO.address}
                  </p>
                  <p className="text-[11px] text-luxury-gold-hover font-sans font-semibold italic mt-1">
                    📍 Landmark Reference: Neighboring the prestigious MANAV SEVA TRUST, Bhagod
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-resort-green/10 rounded-xl text-resort-green border border-resort-green/15 shrink-0">
                  <Phone className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-wider text-gray-400 uppercase font-semibold">Instant Telephones</h4>
                  <a 
                    href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-lg md:text-xl font-mono text-resort-green hover:text-luxury-gold font-bold block mt-1 hover:underline"
                    title="Tap to Dial Frontdesk"
                  >
                    {RESORT_INFO.phone}
                  </a>
                  <p className="text-[11px] text-gray-400 font-sans mt-0.5">
                    Available for room reservations & general services inquiry 24/7.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-resort-green/10 rounded-xl text-resort-green border border-resort-green/15 shrink-0">
                  <Instagram className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-wider text-gray-400 uppercase font-semibold">Instagram Hub</h4>
                  <a
                    href={RESORT_INFO.instagramUrl}
                    target="_blank"
                    rel="no-referrer"
                    className="text-md font-sans text-resort-green hover:text-luxury-gold font-bold block mt-1 hover:underline flex items-center gap-1.5"
                    title="Visit Official Instagram Channel"
                  >
                    <span>@{RESORT_INFO.instagram}</span>
                  </a>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Follow us for seasonal discounts, photo updates & luxury announcements!
                  </p>
                </div>
              </div>
            </div>

            {/* Quick timings indicator card */}
            <div className="p-6 rounded-2xl bg-emerald-beige border border-luxury-gold/15 grid grid-cols-2 gap-4" id="essential-timings-card">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase font-bold text-resort-green">
                  <Clock className="w-4 h-4 text-luxury-gold" />
                  <span>Check-In</span>
                </div>
                <p className="text-xl font-serif font-bold text-resort-green-dark mt-1">12:00 PM</p>
              </div>
              <div className="border-l border-luxury-gold/20 pl-4">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase font-bold text-resort-green">
                  <Clock className="w-4 h-4 text-luxury-gold/80" />
                  <span>Check-Out</span>
                </div>
                <p className="text-xl font-serif font-bold text-resort-green-dark mt-1">10:00 AM</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
