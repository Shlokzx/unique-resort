/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, ChevronLeft, ChevronRight, ArrowDown } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80",
    title: "Celestial Greenery Meets Imperial Luxury",
    highlight: "VALSAD, GUJARAT",
    subtitle: "Welcome to Unique Resort & Lifestyle — a peaceful sanctuary nestled in Bhagod, curated specifically for premium leisure seekers."
  },
  {
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80",
    title: "Indulge in our Heated Indoor Swimming Pool",
    highlight: "RECREATIVE HEAVEN",
    subtitle: "A magnificent jade-tiled indoor sanctuary featuring custom atmospheric lighting, temperature control, and complete privacy."
  },
  {
    image: "https://images.unsplash.com/photo-1510414842594-df61fa2e1372?auto=format&fit=crop&w=1600&q=80",
    title: "Magical Garden Cabanas Under the Sunset",
    highlight: "THE LUSH GREEN LAP",
    subtitle: "Immerse in nature with spectacular lawn canopies, ambient golden hanging bulbs, and high-end services next to Manav Seva Trust."
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const scrollToSection = (id: string) => {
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
    <section id="home" className="relative h-screen min-h-[600px] w-full overflow-hidden bg-resort-green-dark">
      {/* Background Images Slider */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-all duration-[1500ms] ease-in-out ${
            idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-resort-green-dark/90 via-resort-green-dark/65 to-black/40 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
      ))}

      {/* Floating Interactive elements resembling the resort's premium assets */}
      <div className="absolute inset-0 flex items-center z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl text-white">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 bg-luxury-gold/20 border border-luxury-gold/50 px-4 py-2 rounded-full text-xs font-mono font-bold tracking-[0.2em] text-luxury-gold uppercase mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-luxury-gold" />
              <span>{HERO_SLIDES[currentSlide].highlight}</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight mb-6 leading-tight text-white drop-shadow-md">
              {HERO_SLIDES[currentSlide].title}
            </h1>

            {/* Subtitle description */}
            <p className="text-md sm:text-lg md:text-xl text-white/80 font-sans font-light leading-relaxed mb-8 max-w-2.5xl">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('#booking')}
                className="bg-luxury-gold hover:bg-luxury-gold-hover text-white px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-center"
              >
                Book Your Stay
              </button>
              <button
                onClick={() => scrollToSection('#facilities')}
                className="bg-white/10 hover:bg-white/15 border border-white/35 text-white hover:text-white px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase transition-all backdrop-blur-sm text-center"
              >
                Explore Facilities
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 bottom-8 sm:bottom-1/2 translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-black/35 hover:bg-black/55 text-white/85 hover:text-white border border-white/10 transition-all backdrop-blur-xs"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 bottom-8 sm:bottom-1/2 translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-black/35 hover:bg-black/55 text-white/85 hover:text-white border border-white/10 transition-all backdrop-blur-xs"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 h-6" />
      </button>

      {/* Slider Dots indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-8 bg-luxury-gold' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Bounce Down Arrow */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-35 animate-bounce hidden md:block">
        <button
          onClick={() => scrollToSection('#about')}
          className="p-2 rounded-full bg-transparent hover:bg-white/5 text-white/60 hover:text-white transition-all"
          title="Scroll Down"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
