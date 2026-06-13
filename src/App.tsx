/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Facilities from './components/Facilities';
import Dining from './components/Dining';
import Gallery from './components/Gallery';
import LiveChatAndInquiry from './components/LiveChatAndInquiry';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import LocationMap from './components/LocationMap';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 selection:bg-luxury-gold selection:text-white" id="resort-app-root">
      
      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Panoramic Hero Screen Banner */}
      <Hero />

      {/* Main Content Layout Sections */}
      <main id="prime-resort-content">
        
        {/* 3. About Section Card Details */}
        <About />

        {/* 4. Rooms and Suites Cards Grid */}
        <Rooms />

        {/* 5. Worldclass Facilities Bento Grid (Pool, Cinema, Spa, Games) */}
        <Facilities />

        {/* 6. Culinary Menu Specialties & Dining spaces */}
        <Dining />

        {/* 7. Image Gallery Catalog Cards with Overlay Lightbox */}
        <Gallery />

        {/* 8. Interactive Reservation Inquiry & Stay Cost Calculator */}
        <LiveChatAndInquiry />

        {/* 9. Testimonials & Frequently Asked Questions */}
        <TestimonialsAndFaq />

        {/* 10. Coordinates, Contact Details & Google Maps Embed */}
        <LocationMap />

      </main>

      {/* 11. Deep Emerald Forest & Gold Footer block */}
      <Footer />

    </div>
  );
}
