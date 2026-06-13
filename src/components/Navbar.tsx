/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Phone, Menu, X, CalendarCheck2, Instagram } from 'lucide-react';
import { RESORT_INFO } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Suites & Rooms', href: '#rooms' },
    { name: 'Experience & Spa', href: '#facilities' },
    { name: 'Fine Dining', href: '#dining' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Location & Contact', href: '#location' },
  ];

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2 border-b border-luxury-gold/10'
            : 'bg-gradient-to-b from-resort-green-dark/80 to-transparent py-4'
        }`}
        id="top-navbar-container"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} id="nav-logo-wrap">
              <Logo 
                variant={isScrolled ? 'color' : 'light'} 
                size="sm" 
                showTagline={true} 
              />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1" id="desktop-links">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.href)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    isScrolled
                      ? 'text-resort-green hover:text-luxury-gold hover:bg-emerald-beige/50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Premium CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3" id="desktop-cta">
              {/* Quick dial */}
              <a
                href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-mono font-semibold transition-all duration-300 ${
                  isScrolled
                    ? 'text-resort-green hover:text-luxury-gold'
                    : 'text-white hover:text-luxury-gold-light'
                }`}
                title="Call Front Desk"
              >
                <Phone className="w-4 h-4 text-luxury-gold" />
                <span>{RESORT_INFO.phone}</span>
              </a>

              {/* Instagram link */}
              <a
                href={RESORT_INFO.instagramUrl}
                target="_blank"
                rel="no-referrer"
                className={`p-2 rounded-full transition-all duration-300 ${
                  isScrolled
                    ? 'text-resort-green hover:text-luxury-gold hover:bg-emerald-beige/50'
                    : 'text-white hover:text-luxury-gold-light hover:bg-white/10'
                }`}
                title={`Follow us on Instagram @${RESORT_INFO.instagram}`}
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Instant Reservation Button */}
              <button
                onClick={() => handleScrollTo('#booking')}
                className="flex items-center gap-2 bg-luxury-gold hover:bg-luxury-gold-hover text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <CalendarCheck2 className="w-4 h-4" />
                Book Now
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-3" id="mobile-controls">
              <a
                href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
                className={`p-2 rounded-full transition-all ${
                  isScrolled ? 'text-resort-green' : 'text-white'
                }`}
              >
                <Phone className="w-5 h-5 text-luxury-gold" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-md transition-all ${
                  isScrolled ? 'text-resort-green' : 'text-white'
                }`}
                id="mobile-menu-trigger"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          className={`lg:hidden fixed inset-x-0 top-18 bg-white border-b border-luxury-gold/15 shadow-xl transition-all duration-300 origin-top overflow-hidden z-40 ${
            isMobileMenuOpen ? 'max-h-[420px] opacity-100 py-4 scale-y-100' : 'max-h-0 opacity-0 scale-y-0 pointer-events-none'
          }`}
          id="mobile-menu-panel"
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScrollTo(link.href)}
                className="block w-full text-left px-4 py-3 rounded-md text-base font-semibold text-resort-green-dark hover:bg-emerald-beige hover:text-luxury-gold transition duration-200"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-3 px-4">
              <a
                href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-resort-green font-mono font-semibold"
              >
                <Phone className="w-5 h-5 text-luxury-gold" />
                <span>Call {RESORT_INFO.phone}</span>
              </a>
              <a
                href={RESORT_INFO.instagramUrl}
                target="_blank"
                rel="no-referrer"
                className="flex items-center gap-3 text-resort-green font-semibold"
              >
                <Instagram className="w-5 h-5 text-luxury-gold" />
                <span>@{RESORT_INFO.instagram}</span>
              </a>
              <button
                onClick={() => handleScrollTo('#booking')}
                className="w-full flex items-center justify-center gap-2 bg-resort-green hover:bg-resort-green-light text-white py-3.5 rounded-xl font-bold tracking-wider uppercase transition-all shadow-md"
              >
                <CalendarCheck2 className="w-5 h-5 text-luxury-gold" />
                Reserve Room Online
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
