/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../data';
import { Star, MessageSquareQuote, HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';

export default function TestimonialsAndFaq() {
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaqIndex(expandedFaqIndex === index ? null : index);
  };

  return (
    <section id="reviews-faq" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dual Layout Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Testimonial Cards (6 Columns) */}
          <div className="lg:col-span-6 space-y-8" id="testimonials-card-stack">
            <div>
              <span className="text-sm font-mono font-bold tracking-[0.2em] text-luxury-gold uppercase block mb-1">
                GUEST REVIEWS
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-resort-green-dark">
                Stories of Our Visitors
              </h2>
              <div className="w-16 h-1 bg-luxury-gold my-4 rounded-full" id="review-sep" />
            </div>

            <div className="space-y-6">
              {TESTIMONIALS.map((t) => (
                <div 
                  key={t.id} 
                  className="luxury-card p-6 bg-emerald-beige/25 border border-luxury-gold/10 relative hover:border-resort-green/35"
                  id={`testimonial-card-${t.id}`}
                >
                  {/* Floating quotation marks */}
                  <div className="absolute top-6 right-6 text-luxury-gold/15">
                    <MessageSquareQuote className="w-12 h-12" />
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                    ))}
                  </div>

                  {/* Feedback Text */}
                  <p className="text-xs sm:text-sm text-gray-700 font-sans italic leading-relaxed mb-6 select-text">
                    "{t.feedback}"
                  </p>

                  {/* Guest Info */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 flex-wrap gap-2">
                    <div>
                      <h4 className="font-serif font-semibold text-sm text-resort-green-dark">{t.name}</h4>
                      <p className="text-[10px] text-gray-400 font-mono mt-0.5">{t.location}</p>
                    </div>
                    <span className="text-[11px] font-mono text-luxury-gold tracking-wider">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: FAQ interactive Accordion cards (6 Columns) */}
          <div className="lg:col-span-6 space-y-8" id="faq-accordions-stack">
            <div>
              <span className="text-sm font-mono font-bold tracking-[0.2em] text-luxury-gold uppercase block mb-1">
                COMMON INQUIRIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-resort-green-dark">
                Frequently Asked
              </h2>
              <div className="w-16 h-1 bg-luxury-gold my-4 rounded-full" id="faq-sep" />
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isExpanded = expandedFaqIndex === index;
                return (
                  <div
                    key={index}
                    onClick={() => toggleFaq(index)}
                    className="luxury-card p-5 bg-white border border-gray-100 cursor-pointer select-none hover:border-luxury-gold"
                    id={`faq-item-card-${index}`}
                  >
                    <div className="flex justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-luxury-gold shrink-0" />
                        <h4 className="font-serif font-bold text-sm text-resort-green-dark leading-snug">
                          {faq.question}
                        </h4>
                      </div>
                      <div className="text-luxury-gold bg-emerald-beige p-1 rounded-md shrink-0">
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </div>
                    </div>

                    <div
                      className={`transition-all duration-300 overflow-hidden ${
                        isExpanded ? 'max-h-[250px] opacity-100 mt-4 border-t border-gray-100 pt-3' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-sans select-text">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
