/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ROOMS, RESORT_INFO } from '../data';
import { Calendar, Users, Phone, User, CheckCircle2, Ticket, Sparkles, Send, BellRing } from 'lucide-react';

export default function LiveChatAndInquiry() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNum: '',
    roomSelection: 'Royal Crown Suite', // default match
    checkInDate: '',
    checkOutDate: '',
    totalGuests: '2',
    notes: '',
    specialRequest: [] as string[]
  });

  const [inquiryResult, setInquiryResult] = useState<boolean | null>(null);
  const [calculatedTotal, setCalculatedTotal] = useState<number | null>(null);

  const requestOptions = [
    { label: 'Swan Towel Art Setups', value: 'swan_art' },
    { label: 'Complimentary Spa Coupons', value: 'spa_coupon' },
    { label: 'Gujrati Thali Special booking', value: 'thali_order' },
    { label: 'Private Movie Theatre Pass', value: 'cinema_pass' }
  ];

  // Dynamically calculate estimated room pricing when check-in/checkout dates are modified
  const computePriceEstimate = (checkIn: string, checkOut: string, roomName: string) => {
    if (!checkIn || !checkOut) return;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) {
      const selectedObj = ROOMS.find(r => r.name === roomName);
      if (selectedObj) {
        setCalculatedTotal(selectedObj.pricePerNight * diffDays);
      }
    } else {
      setCalculatedTotal(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    if (name === 'checkInDate' || name === 'checkOutDate' || name === 'roomSelection') {
      computePriceEstimate(updatedForm.checkInDate, updatedForm.checkOutDate, updatedForm.roomSelection);
    }
  };

  const toggleSpecialRequest = (value: string) => {
    const isPresent = formData.specialRequest.includes(value);
    const updatedArr = isPresent
      ? formData.specialRequest.filter(v => v !== value)
      : [...formData.specialRequest, value];
    
    setFormData({ ...formData, specialRequest: updatedArr });
  };

  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validation
    if (!formData.fullName || !formData.phoneNum || !formData.checkInDate || !formData.checkOutDate) {
      alert("Please fill in all mandatory details (*)");
      return;
    }
    
    // Play sound or mock call, and show beautiful success state card
    setInquiryResult(true);
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      phoneNum: '',
      roomSelection: 'Royal Crown Suite',
      checkInDate: '',
      checkOutDate: '',
      totalGuests: '2',
      notes: '',
      specialRequest: []
    });
    setCalculatedTotal(null);
    setInquiryResult(null);
  };

  return (
    <section id="booking" className="relative py-24 overflow-hidden scroll-mt-16">
      {/* Decorative Background Image with Blur & Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/resort_bg_luxury_1781320074181.jpg"
          alt="Luxury Resort Backdrop"
          className="w-full h-full object-cover object-center scale-102"
          referrerPolicy="no-referrer"
        />
        {/* Semi-transparent overlay to ensure high readability and premium aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-resort-green-dark/75 via-emerald-beige/95 to-resort-green-dark/75" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10" id="booking-container">
        
        {/* Core Card wrapper */}
        <div className="luxury-card overflow-hidden bg-white/95 backdrop-blur-md hover:border-luxury-gold shadow-2xl relative" id="booking-main-card">
          
          {/* Success Banner state */}
          {inquiryResult ? (
            <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[450px]" id="booking-success-layout">
              <div className="w-20 h-20 bg-resort-green/10 border border-resort-green/25 text-resort-green rounded-full flex items-center justify-center mb-6 animate-pulse">
                <CheckCircle2 className="w-10 h-10 text-luxury-gold" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-luxury-gold mb-2 block">
                RESERVATION REQUEST RECORDED
              </span>
              <h3 className="text-3xl font-serif font-bold text-resort-green-dark mb-4">
                Thank You, {formData.fullName}!
              </h3>
              <p className="text-sm text-gray-500 max-w-lg mb-8 leading-relaxed">
                Your luxury booking request for the <strong className="text-resort-green">{formData.roomSelection}</strong> has been transferred successfully to our front-desk coordinators. One of our managers will dial you on <strong className="text-resort-green">{formData.phoneNum}</strong> within the next 15 minutes to confirm room keys and process digital deposit.
              </p>

              {calculatedTotal && (
                <div className="bg-emerald-beige px-6 py-3 rounded-xl font-mono text-xs border border-luxury-gold/25 text-resort-green mb-8">
                  Estimated Pricing Model: <strong className="text-resort-green-dark text-sm">₹{calculatedTotal.toLocaleString('en-IN')}</strong>
                </div>
              )}

              <div className="flex gap-4">
                <a
                  href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
                  className="px-6 py-3 bg-luxury-gold hover:bg-luxury-gold-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 shadow"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 02632 241 111 Now</span>
                </a>
                <button
                  onClick={handleResetForm}
                  className="px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 text-xs font-bold text-gray-500 transition-all"
                >
                  Place Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmission} className="p-6 sm:p-10 lg:p-12 space-y-8" id="reservation-request-form">
              
              {/* Header inside card */}
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-center gap-2 text-luxury-gold font-mono text-xs uppercase mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Instant Availability Checks</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-resort-green-dark">
                  Reservation Inquiry
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Fill in your preferred dates to draft key calculations. Our office will phone you immediately.
                </p>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>Your Full Name <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Dr. Anish Patel"
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>

                {/* 2. Contact Phone */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>Telephone / Mobile <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="tel"
                    name="phoneNum"
                    required
                    value={formData.phoneNum}
                    onChange={handleInputChange}
                    placeholder="e.g. 098765 43210"
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>

                {/* 3. Room Selection Dropdown */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase">
                    Preferred Room / Suite Category
                  </label>
                  <select
                    name="roomSelection"
                    id="preferred-room-type"
                    value={formData.roomSelection}
                    onChange={handleInputChange}
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-sans bg-white focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  >
                    {ROOMS.map(room => (
                      <option key={room.id} value={room.name}>
                        {room.name} — (₹{room.pricePerNight.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Total Guests Selection */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>Total Staying Guests</span>
                  </label>
                  <select
                    name="totalGuests"
                    value={formData.totalGuests}
                    onChange={handleInputChange}
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-sans bg-white focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4">4 Adults + Children</option>
                  </select>
                </div>

                {/* 5. Check-In Date */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>Check-In Date <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="date"
                    name="checkInDate"
                    required
                    value={formData.checkInDate}
                    onChange={handleInputChange}
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold bg-white"
                  />
                </div>

                {/* 6. Check-Out Date */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono font-bold text-gray-650 uppercase flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>Check-Out Date <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="date"
                    name="checkOutDate"
                    required
                    value={formData.checkOutDate}
                    onChange={handleInputChange}
                    className="p-3.5 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold bg-white"
                  />
                </div>

              </div>

              {/* Special Options checklist */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="text-xs font-mono font-bold text-gray-650 uppercase mb-4 flex items-center gap-1.5">
                  <Ticket className="w-4 h-4 text-luxury-gold" />
                  <span>Optional Complimentary Suite Add-ons</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="add-ons-grid">
                  {requestOptions.map((opt) => {
                    const checked = formData.specialRequest.includes(opt.value);
                    return (
                      <div
                        key={opt.value}
                        onClick={() => toggleSpecialRequest(opt.value)}
                        className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between select-none ${
                          checked
                            ? 'bg-resort-green/10 border-resort-green text-resort-green font-semibold'
                            : 'bg-white border-gray-100 hover:border-luxury-gold/53 text-gray-600'
                        }`}
                      >
                        <span className="text-xs">{opt.label}</span>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          checked ? 'bg-resort-green text-white border-resort-green' : 'border-gray-300'
                        }`}>
                          {checked && <span className="text-[9px]">✓</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special details / comments text box */}
              <div className="flex flex-col gap-1.5" id="notes-stack">
                <label className="text-xs font-mono font-bold text-gray-650 uppercase">
                  Additional Notes (e.g. Vegetarian diet, Airport transfers, Valet requests)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Tell us about special occasions, birthday surprise setups, or child bed requirements..."
                  className="p-3.5 rounded-xl border border-gray-200 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                />
              </div>

              {/* Dynamic Rates Calculator and Submit button layer */}
              <div className="bg-emerald-beige/50 border border-luxury-gold/20 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6" id="booking-submit-card">
                <div>
                  {calculatedTotal ? (
                    <div className="font-sans">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-450 block">ESTIMATED STAY CONTRACT</span>
                      <strong className="text-2xl font-serif text-resort-green font-bold block mt-0.5">₹{calculatedTotal.toLocaleString('en-IN')}</strong>
                      <span className="text-[10px] text-gray-400 block mt-0.5">Subject to seasonal tax ratios</span>
                    </div>
                  ) : (
                    <div className="font-sans text-center md:text-left">
                      <span className="text-xs font-mono font-bold text-gray-400 flex items-center gap-1.5">
                        <BellRing className="w-4 h-4 text-luxury-gold" />
                        <span>Interactive Billing active</span>
                      </span>
                      <p className="text-[11px] text-gray-500 mt-1 max-w-sm">
                        Estimated prices appear instantly once you select check-in and check-out parameters.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-4 bg-resort-green hover:bg-resort-green-light text-white rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-luxury-gold" />
                  <span>Submit Inquiry Request</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
