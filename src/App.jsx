import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SignatureExperience from './components/SignatureExperience';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

function AppContent() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate initial loading assets check
    const handleLoad = () => setIsReady(true);
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      // Fallback in case load takes too long
      const fallback = setTimeout(handleLoad, 1000);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(fallback);
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-warmwhite dark:bg-espresso text-coffee dark:text-warmwhite transition-colors duration-300">
      {/* Custom Global Cursor */}
      <CustomCursor />
      
      {/* Immersive Loading Screen */}
      <Loader isReady={isReady} />
      
      {/* Sticky Premium Nav */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Menu />
        <SignatureExperience />
        <Gallery />
        <Reviews />
        <Instagram />
        <Contact />
      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Floating Utilities (WhatsApp & Back-to-Top) */}
      <FloatingWidgets />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
