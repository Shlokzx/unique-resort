/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  type: 'suite' | 'deluxe' | 'villa' | 'executive';
  image: string;
  description: string;
  pricePerNight: number;
  size: string;
  occupancy: string;
  bedType: string;
  amenities: string[];
  featured: boolean;
}

export interface Facility {
  id: string;
  name: string;
  icon: string; // lucide icon name
  image: string;
  description: string;
  timing: string;
  highlight: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'breakfast' | 'main' | 'desserts' | 'garden-beverages';
  description: string;
  price: string;
  tag?: 'Chef Special' | 'Traditional Gujrati' | 'Organic' | 'Refreshed';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'lobby' | 'rooms' | 'pool' | 'dining' | 'outdoors' | 'activities';
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  feedback: string;
  date: string;
}
