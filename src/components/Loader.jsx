import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';

export default function Loader({ isReady }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isReady) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [isReady]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-espresso"
        >
          {/* Animated Logo Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            {/* Logo Circular Badge */}
            <Logo className="w-56 h-56 md:w-64 md:h-64 text-caramel" />
            
            {/* Loading text indicator */}
            <motion.div
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-8 font-body text-[9px] tracking-[0.35em] text-cream/50 uppercase"
            >
              Brewing Excellence
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
