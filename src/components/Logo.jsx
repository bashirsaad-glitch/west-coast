import React from 'react';

// Custom SVG letters for "WEST COAST" to replicate the hand-drawn Art Deco feel of the logo
const WestCoastTextPaths = () => (
  <g className="stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* W */}
    <path d="M 15 50 L 21 80 L 26.5 62 L 32 80 L 38 50" />
    {/* E */}
    <path d="M 56 50 L 44 50 L 44 80 L 56 80" />
    <path d="M 44 64 L 53 65" /> {/* Slanted middle bar */}
    {/* S */}
    <path d="M 74 53 C 74 48, 62 48, 62 57 C 62 67, 74 65, 74 73 C 74 81, 62 82, 62 77" />
    {/* T */}
    <path d="M 80 50 L 96 50" />
    <path d="M 88 50 L 88 80" />

    {/* C */}
    <path d="M 125 54 C 122 49, 110 49, 110 65 C 110 81, 122 81, 125 76" />
    {/* O */}
    <path d="M 137.5 50 C 130 50, 130 80, 137.5 80 C 145 80, 145 50, 137.5 50 Z" />
    {/* A */}
    <path d="M 150 80 L 157.5 50 L 165 80" />
    <path d="M 153 71 L 162 71" />
    {/* S */}
    <path d="M 181 53 C 181 48, 169 48, 169 57 C 169 67, 181 65, 181 73 C 181 81, 169 82, 169 77" />
    {/* T */}
    <path d="M 187 50 L 203 50" />
    <path d="M 195 50 L 195 80" />

    {/* Double Underlines */}
    {/* Under WEST */}
    <line x1="12" y1="85" x2="99" y2="85" strokeWidth="1.5" />
    <line x1="12" y1="89" x2="99" y2="89" strokeWidth="1.5" />
    {/* Under COAST */}
    <line x1="107" y1="85" x2="206" y2="85" strokeWidth="1.5" />
    <line x1="107" y1="89" x2="206" y2="89" strokeWidth="1.5" />
    
    {/* Little "=" tick at the end */}
    <line x1="209" y1="87" x2="214" y2="87" strokeWidth="1.5" />
    <line x1="209" y1="91" x2="214" y2="91" strokeWidth="1.5" />
  </g>
);

// The top wave/bean accent emblem
const LogoWaveEmblem = () => (
  <g className="fill-current">
    {/* Top main wave */}
    <path d="M78,40 C95,23 133,23 152,40 C134,44 100,44 78,40 Z" />
    {/* Bottom accent curve */}
    <path d="M110,46 C120,44 135,46 144,49 C135,48 121,47 110,46 Z" />
  </g>
);

// 1. Circular Badge Logo Component
export function Logo({ className = "w-48 h-48", dark = false }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 240 240"
        className={`w-full h-full ${dark ? 'text-espresso bg-warmwhite' : 'text-caramel bg-transparent'}`}
      >
        {/* Outer Circular frame */}
        <circle cx="120" cy="120" r="115" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-20" />
        
        {/* Center alignment group */}
        <g transform="translate(10, 45)" className="text-caramel">
          {/* Wave Emblem */}
          <LogoWaveEmblem />
          
          {/* WEST COAST script */}
          <WestCoastTextPaths />
          
          {/* Subtitle: THE DARK BEAN HOUSE */}
          <text
            x="110"
            y="114"
            fontFamily="'Poppins', sans-serif"
            fontSize="10"
            fontWeight="700"
            fill="currentColor"
            letterSpacing="3"
            textAnchor="middle"
            className="uppercase tracking-[0.25em]"
          >
            The Dark Bean House
          </text>
        </g>
      </svg>
    </div>
  );
}

// 2. Horizontal Logo Component (Perfect for Navbar)
export function LogoHorizontal({ className = "h-10" }) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Small wave emblem */}
      <svg
        viewBox="60 20 120 40"
        className="w-12 h-6 text-caramel fill-current"
      >
        <LogoWaveEmblem />
      </svg>
      {/* Title & subtitle stack */}
      <div className="flex flex-col">
        <span className="font-heading text-base md:text-lg font-bold tracking-widest text-coffee dark:text-warmwhite leading-none uppercase">
          WEST COAST
        </span>
        <span className="font-accent text-[9px] tracking-[0.2em] text-caramel uppercase mt-0.5 font-semibold">
          THE DARK BEAN HOUSE
        </span>
      </div>
    </div>
  );
}
