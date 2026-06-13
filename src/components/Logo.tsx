/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'color';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({
  className = '',
  variant = 'color',
  showTagline = true,
  size = 'md'
}: LogoProps) {
  // Theme styling configurations
  const textPrimaryClass = variant === 'light' 
    ? 'text-white' 
    : variant === 'dark' 
      ? 'text-resort-green-dark' 
      : 'text-resort-green';

  const textGoldClass = variant === 'light' 
    ? 'text-luxury-gold-light' 
    : 'text-luxury-gold';

  const taglineClass = variant === 'light' 
    ? 'text-luxury-gold-light/80' 
    : 'text-resort-green/70';

  const leafGreen = variant === 'light' ? '#ffffff' : '#113c22';
  const figureGold = '#c5a85c';

  const sizeClasses = {
    sm: {
      svg: 'h-8 w-8',
      title: 'text-xl tracking-wider',
      subtitle: 'text-xs tracking-wide',
      tagline: 'text-[9px]'
    },
    md: {
      svg: 'h-11 w-11',
      title: 'text-2xl md:text-3xl tracking-widest',
      subtitle: 'text-sm md:text-md tracking-[0.2em]',
      tagline: 'text-[10px] md:text-xs'
    },
    lg: {
      svg: 'h-16 w-16',
      title: 'text-4xl tracking-widest',
      subtitle: 'text-lg tracking-[0.25em]',
      tagline: 'text-sm'
    }
  }[size];

  return (
    <div className={`flex items-center gap-3 font-sans select-none ${className}`} id="brand-logo-container">
      {/* Dynamic Handcrafted Leaf & Human Abstract Symbol from the real uploaded logo */}
      <svg 
        viewBox="0 0 100 100" 
        className={`${sizeClasses.svg} shrink-0 ease-in-out duration-300`} 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        id="luxury-logo-svg"
      >
        {/* Outer green circular leaf halo */}
        <path 
          d="M50 10C27.91 10 10 27.91 10 50C10 72.09 27.91 90 50 90C72.09 90 90 72.09 90 50C90 41.25 87.19 33.15 82.4 26.5L72.2 38.2C74.6 41.8 76 45.8 76 50C76 64.36 64.36 76 50 76C35.64 76 24 64.36 24 50C24 35.64 35.64 24 50 24C55.05 24 59.78 25.44 63.8 27.9L74.8 17.5C68 12.8 59.5 10 50 10Z" 
          fill={leafGreen} 
        />
        {/* Abstract leaf tips at top */}
        <path 
          d="M74.8 17.5C76.2 16.1 78.5 16.1 79.9 17.5C81.3 18.9 81.3 21.2 79.9 22.6L72.2 30L67.1 24.9L74.8 17.5Z" 
          fill={leafGreen} 
        />
        <path 
          d="M63.8 27.9C65.2 26.5 67.5 26.5 68.9 27.9C70.3 29.3 70.3 31.6 68.9 33L63.8 38.1L58.7 33L63.8 27.9Z" 
          fill={leafGreen} 
        />
        {/* Golden human figure with outstretched arms (representing lifestyle, luxury and hospitality) */}
        <circle cx="58" cy="38" r="7" fill={figureGold} />
        <path 
          d="M48 64C48 53.5 53 45.5 58 45.5C63 45.5 65.5 50 64.5 57C63.5 64 56.5 76 48 83C44 76.5 48 70 48 64Z" 
          fill={figureGold} 
        />
        {/* Companion human shape inside in matching theme hue */}
        <circle cx="44" cy="48" r="5" fill={variant === 'light' ? '#b4934a' : '#225939'} />
        <path 
          d="M37 68C37 59.6 40.5 53.2 44.5 53.2C48.5 53.2 50.5 56.8 49.7 62.4C48.9 68 43.3 77.6 36.5 83.2C33.3 78 37 72.8 37 68Z" 
          fill={variant === 'light' ? '#b4934a' : '#225939'} 
        />
      </svg>

      <div className="flex flex-col justify-center leading-none" id="logo-text-stack">
        <h1 className={`${sizeClasses.title} font-serif font-bold ${textPrimaryClass} tracking-wider`} style={{ fontWeight: '800' }}>
          UNIQUE
        </h1>
        <div className="flex items-center gap-1 my-[2px]">
          <span className={`${sizeClasses.subtitle} font-serif italic ${textGoldClass} font-medium`}>
            Resort & Lifestyle
          </span>
        </div>
        {showTagline && (
          <span className={`${sizeClasses.tagline} font-sans tracking-[0.08em] uppercase ${taglineClass} font-medium mt-[1px]`}>
            The Lush Green Life of Luxury
          </span>
        )}
      </div>
    </div>
  );
}
