/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Logo from './Logo';
import { Mail, Phone, MapPin, Instagram, Anchor, HelpCircle, ShieldAlert } from 'lucide-react';
import { RESORT_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-resort-green-dark text-white pt-16 pb-8 border-t border-luxury-gold/25" id="resort-footer-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Logo, Links lists & Contact column details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Logo & Description block (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <Logo variant="light" size="sm" showTagline={true} />
            <p className="text-xs text-white/60 leading-relaxed font-sans max-w-sm">
              An exquisitely crafted boutique resort estate in Bhagod, Valsad, Gujarat. Engineered around luxurious indoor swimming pools, cinema private screens, specialized Indian culinary halls, and majestic garden spaces.
            </p>
            {/* Quick Instagram badge */}
            <div className="flex gap-3">
              <a
                href={RESORT_INFO.instagramUrl}
                target="_blank"
                rel="no-referrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/15 hover:border-luxury-gold hover:text-luxury-gold transition-all text-white flex items-center justify-center"
                title={`Visit @${RESORT_INFO.instagram} on Instagram`}
              >
                <Instagram className="w-5 h-5 text-luxury-gold" />
              </a>
              <span className="text-xs font-mono font-medium text-white/50 self-center">
                @{RESORT_INFO.instagram}
              </span>
            </div>
          </div>

          {/* Nav Links Column 1 (2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c5a85c] border-b border-white/5 pb-2">
              The Estate
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/70">
              <li>
                <button onClick={() => handleScrollTo('#home')} className="hover:text-[#c5a85c] transition duration-200">
                  Welcome Home
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#about')} className="hover:text-[#c5a85c] transition duration-200">
                  Resort Story
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#rooms')} className="hover:text-[#c5a85c] transition duration-200">
                  Suites & Villas
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#gallery')} className="hover:text-[#c5a85c] transition duration-200">
                  Photo Album
                </button>
              </li>
            </ul>
          </div>

          {/* Experience Links Column 2 (2 columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c5a85c] border-b border-white/5 pb-2">
              Luxurious Assets
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/70">
              <li>
                <button onClick={() => handleScrollTo('#facilities')} className="hover:text-[#c5a85c] transition duration-200">
                  Indoor Heated Pool
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#dining')} className="hover:text-[#c5a85c] transition duration-200">
                  Signature Restaurant
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#facilities')} className="hover:text-[#c5a85c] transition duration-200">
                  Private Sound Cinema
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('#facilities')} className="hover:text-[#c5a85c] transition duration-200">
                  Canopy Garden Cafe
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Helpline Address column (3 columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c5a85c] border-b border-white/5 pb-2">
              Contact Reception
            </h4>
            <div className="flex flex-col gap-3 text-xs text-white/70">
              
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span className="leading-snug text-white/60">
                  Bhagod, Valsad, Gujarat 396020 <br/>
                  <span className="italic text-[#c5a85c] font-medium">(Next to Manav Seva Trust)</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-luxury-gold shrink-0" />
                <a 
                  href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} 
                  className="font-mono font-semibold hover:text-[#c5a85c] text-white underline"
                >
                  {RESORT_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-luxury-gold shrink-0" />
                <a 
                  href={`mailto:${RESORT_INFO.email}`} 
                  className="hover:text-[#c5a85c] text-white/65"
                >
                  {RESORT_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Segment: Copyright & platform tags */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40" id="footer-bottom-bar">
          <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
            <span>
              &copy; {currentYear} <strong>{RESORT_INFO.name}</strong>. All rights reserved. Registered in Valsad, Gujarat, India.
            </span>
            <span className="text-[10px] text-white/20">
              Unique Resort & Lifestyle Slogan: "The Lush Green Life Of Luxury"
            </span>
          </div>
          
          <div className="flex gap-4 font-mono text-[10px] tracking-wider uppercase">
            <span className="text-[#c5a85c] font-bold">★ Five-Star Luxury Hospitality</span>
            <span className="text-white/25">|</span>
            <button onClick={() => handleScrollTo('#reviews-faq')} className="hover:text-white transition duration-200">
              Terms & FAQs
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
