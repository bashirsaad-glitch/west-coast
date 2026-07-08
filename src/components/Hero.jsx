import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

export default function Hero() {
  const containerRef = useRef(null);
  
  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const steamY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-screen w-full overflow-hidden bg-espresso flex items-center justify-center"
    >
      {/* Background Image with Parallax and Overlay */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center select-none"
        type="image"
        role="img"
        aria-label="Cafe Interior background"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url('/images/hero.jpg')` }}
        />
        {/* Cinematic dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/35" />
      </motion.div>

      {/* Floating Coffee Beans / Particles (Decorative) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] left-[10%] w-8 h-8 opacity-20 border border-caramel/40 rounded-full flex items-center justify-center text-[10px] text-caramel"
        >
          ☕
        </motion.div>
        <motion.div
          animate={{ y: [0, 25, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[30%] right-[15%] w-10 h-10 opacity-20 border border-cream/30 rounded-full flex items-center justify-center text-[12px] text-cream"
        >
          ✨
        </motion.div>
      </div>

      {/* Content Area */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 flex items-center space-x-2 bg-caramel/10 border border-caramel/30 backdrop-blur-md px-4 py-1.5 rounded-full"
        >
          <Sparkles className="w-4 h-4 text-caramel" />
          <span className="font-accent text-xs tracking-[0.2em] text-cream uppercase font-medium">
            Pakpattan's Signature Coffee Destination
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div style={{ y: textY }} className="w-full">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-warmwhite leading-tight"
          >
            Experience the Perfect Cup at <br />
            <span className="text-gradient font-accent font-normal italic">
              West Coast Coffee House
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
            className="mt-6 font-body text-base sm:text-xl font-light text-cream/80 max-w-2xl mx-auto tracking-wide"
          >
            Fresh Coffee <span className="text-caramel font-bold mx-2">•</span> 
            Delicious Food <span className="text-caramel font-bold mx-2">•</span> 
            Cozy Atmosphere
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#menu"
              className="w-full sm:w-auto font-body text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-coffee to-caramel text-warmwhite px-8 py-4 rounded-full shadow-xl hover:shadow-caramel/25 hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Menu
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto font-body text-xs font-semibold tracking-widest uppercase border border-warmwhite/30 text-warmwhite hover:bg-warmwhite hover:text-espresso px-8 py-4 rounded-full hover:-translate-y-0.5 transition-all duration-300"
            >
              Visit Us
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Steam and Cup Illustration Container (Parallax) */}
      <motion.div
        style={{ y: steamY }}
        className="absolute bottom-16 right-[10%] hidden xl:flex flex-col items-center pointer-events-none select-none z-10 opacity-30"
      >
        {/* CSS Animated Steam Lines */}
        <div className="flex space-x-3 mb-4">
          <div className="w-1.5 h-16 bg-gradient-to-t from-caramel/60 to-transparent rounded-full animate-steam-slow blur-[1px]" />
          <div className="w-1.5 h-20 bg-gradient-to-t from-cream/40 to-transparent rounded-full animate-steam-medium blur-[1.5px]" />
          <div className="w-1.5 h-16 bg-gradient-to-t from-caramel/50 to-transparent rounded-full animate-steam-fast blur-[1px]" />
        </div>
        
        {/* Custom Logo Badge */}
        <Logo className="w-56 h-56 text-caramel" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-cream/70"
      >
        <span className="font-body text-[10px] tracking-[0.25em] uppercase mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-caramel" />
        </motion.div>
      </motion.div>
    </section>
  );
}
