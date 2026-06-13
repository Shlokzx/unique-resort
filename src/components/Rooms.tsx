/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ROOMS } from '../data';
import { Room } from '../types';
import { BedDouble, Users, Maximize, ArrowRight, CheckCircle2, DollarSign } from 'lucide-react';

export default function Rooms() {
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const filteredRooms = filterType === 'all' 
    ? ROOMS 
    : ROOMS.filter(r => r.type === filterType);

  const handleInquireRoom = (roomName: string) => {
    // Fill room name in booking form, then smooth scroll
    const roomInputSelection = document.getElementById('preferred-room-type') as HTMLSelectElement;
    if (roomInputSelection) {
      roomInputSelection.value = roomName;
    }
    
    // Smooth scroll
    const bookingSection = document.querySelector('#booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooms" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-mono font-bold tracking-[0.25em] text-luxury-gold uppercase block mb-3">
            ACCOMMODATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-resort-green-dark">
            Luxurious Suites & Villas
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto my-4 rounded-full" />
          <p className="text-sm sm:text-md text-gray-500 font-sans max-w-xl mx-auto">
            Each space features premium acoustic soundproofing, automated cooling, handpicked walnut timber, and custom crafted towel welcome arts.
          </p>

          {/* Filtering buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8" id="filter-wrapper">
            {['all', 'suite', 'deluxe', 'villa', 'executive'].map((category) => (
              <button
                key={category}
                onClick={() => setFilterType(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-350 border ${
                  filterType === category
                    ? 'bg-resort-green text-white border-resort-green shadow-md'
                    : 'bg-emerald-beige/40 text-resort-green-dark border-luxury-gold/20 hover:bg-emerald-beige hover:border-luxury-gold/50'
                }`}
              >
                {category === 'all' ? 'All Rooms' : `${category}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Rooms Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center justify-items-center items-stretch" id="rooms-cards-grid">
          {filteredRooms.map((room) => (
            <div 
              key={room.id}
              className="luxury-card overflow-hidden bg-white flex flex-col h-full w-full max-w-xl border border-gray-100"
              id={`room-card-${room.id}`}
            >
              {/* Picture view */}
              <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0 group">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Featured Badge */}
                {room.featured && (
                  <span className="absolute top-4 left-4 bg-resort-green-dark text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-md border border-luxury-gold/40 shadow-md">
                    Featured Suite
                  </span>
                )}

                {/* Price Tag Overlay */}
                <div className="absolute bottom-4 right-4 bg-white/95 text-resort-green-dark font-mono font-bold px-4 py-2 rounded-xl shadow-lg border border-luxury-gold/20 flex items-baseline">
                  <span className="text-xl font-serif text-resort-green">₹{room.pricePerNight.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-gray-500 font-sans font-normal ml-1">/ Night</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className="text-[10px] font-mono text-luxury-gold uppercase tracking-widest font-semibold block mb-1">
                    {room.type} category
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-resort-green-dark">
                    {room.name}
                  </h3>
                </div>

                <p className="text-sm text-gray-650 leading-relaxed font-sans mb-6 line-clamp-3">
                  {room.description}
                </p>

                {/* Facilities Pills */}
                <div className="grid grid-cols-3 gap-3 border-t border-b border-gray-100 py-4 mb-6 text-gray-600">
                  <div className="flex flex-col items-center justify-center text-center">
                    <Maximize className="w-5 h-5 text-luxury-gold mb-1" />
                    <span className="text-[11px] font-medium text-gray-800">{room.size}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center border-l border-r border-gray-100">
                    <Users className="w-5 h-5 text-luxury-gold mb-1" />
                    <span className="text-[11px] font-medium text-gray-800">{room.occupancy}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center">
                    <BedDouble className="w-5 h-5 text-luxury-gold mb-1" />
                    <span className="text-[11px] font-medium text-gray-800 line-clamp-1">{room.bedType.split(' ')[0]} bed</span>
                  </div>
                </div>

                {/* Amenities checklist preview */}
                <div className="mb-8">
                  <h4 className="text-xs font-mono font-bold tracking-wider text-gray-500 uppercase mb-3">Included Extras:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.amenities.slice(0, 4).map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-resort-green-bright shrink-0" />
                        <span className="line-clamp-1">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="mt-auto flex items-center gap-3">
                  <button
                    onClick={() => setSelectedRoom(room)}
                    className="px-4 py-2.5 rounded-lg border border-resort-green/20 text-resort-green hover:bg-emerald-beige text-xs font-bold transition-all"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleInquireRoom(room.name)}
                    className="flex-grow flex items-center justify-center gap-2 bg-resort-green hover:bg-resort-green-light text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <span>Reserve Suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Room Detail Modal popup */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all">
            <div className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-luxury-gold/20">
              <div className="relative aspect-video">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 h-9 w-9 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                  <div>
                    <span className="text-xs font-mono text-luxury-gold uppercase tracking-wider">{selectedRoom.type} room choice</span>
                    <h3 className="text-2xl font-serif font-bold text-resort-green-dark">{selectedRoom.name}</h3>
                  </div>
                  <div className="bg-resort-green/10 text-resort-green font-mono font-bold px-4 py-2 rounded-xl border border-resort-green/15">
                    ₹{selectedRoom.pricePerNight}/night
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed mb-6">
                  {selectedRoom.description}
                </p>

                <div className="grid grid-cols-3 gap-2 bg-emerald-beige/40 p-4 rounded-xl mb-6 text-center text-xs">
                  <div>
                    <span className="text-gray-500 block">Total Area</span>
                    <strong className="text-resort-green-dark font-semibold mt-0.5 block">{selectedRoom.size}</strong>
                  </div>
                  <div className="border-l border-r border-gray-200">
                    <span className="text-gray-500 block">Max Guests</span>
                    <strong className="text-resort-green-dark font-semibold mt-0.5 block">{selectedRoom.occupancy}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Bed Arrangements</span>
                    <strong className="text-resort-green-dark font-semibold mt-0.5 block">{selectedRoom.bedType}</strong>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-3">All Suite Privileges & Amenities:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedRoom.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="w-1/3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 text-xs font-bold text-gray-600 transition-all text-center"
                  >
                    Close Window
                  </button>
                  <button
                    onClick={() => {
                      setSelectedRoom(null);
                      handleInquireRoom(selectedRoom.name);
                    }}
                    className="flex-grow py-3 bg-resort-green hover:bg-resort-green-light text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md text-center"
                  >
                    Inquire For This Room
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
