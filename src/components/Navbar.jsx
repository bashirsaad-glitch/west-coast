import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu as MenuIcon, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { LogoHorizontal } from './Logo';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Monitor scroll for transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Experience', href: '#experience' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'glass-nav py-4 shadow-lg'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center group">
            <LogoHorizontal />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative font-body text-sm font-medium tracking-wider text-coffee/80 dark:text-warmwhite/80 hover:text-caramel dark:hover:text-caramel transition-colors py-2 uppercase"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Theme Toggle + Contact Button + Mobile Burger */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-full bg-coffee/5 dark:bg-warmwhite/5 text-coffee dark:text-warmwhite hover:bg-caramel hover:text-espresso dark:hover:bg-caramel dark:hover:text-espresso transition-all duration-300"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* CTA Button */}
            <a
              href="#contact"
              className="hidden sm:inline-block font-body text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-coffee to-caramel text-warmwhite dark:text-espresso dark:from-cream dark:to-caramel px-6 py-3 rounded-full hover:shadow-lg hover:shadow-caramel/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              Visit Us
            </a>

            {/* Mobile Navigation Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-coffee dark:text-warmwhite hover:text-caramel transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[80px] z-30 lg:hidden w-full bg-warmwhite dark:bg-espresso backdrop-blur-lg border-t border-coffee/10 dark:border-cream/10 px-6 py-8"
          >
            <nav className="flex flex-col space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="font-heading text-2xl tracking-wider text-coffee dark:text-warmwhite hover:text-caramel transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-6 border-t border-coffee/10 dark:border-warmwhite/10">
                <a
                  href="tel:03091291111"
                  className="block text-center font-body text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-coffee to-caramel text-warmwhite dark:text-espresso dark:from-cream dark:to-caramel py-4 rounded-full"
                >
                  Call Now: 03091291111
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
