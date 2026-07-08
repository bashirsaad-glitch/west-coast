import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const images = [
    { src: '/images/hero.jpg', title: 'West Coast Interior', subtitle: 'Luxurious atmosphere & warm lighting' },
    { src: '/images/about.jpg', title: 'Artisanal Latte Art', subtitle: 'Crafted with premium organic beans' },
    { src: '/images/interior.jpg', title: 'Cozy Armchair Seating', subtitle: 'A silent escape for creators' },
    { src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop', title: 'Freshly Brewed Cups', subtitle: 'Perfect temperature extraction' },
    { src: '/images/plate.jpg', title: 'Signature Molten Lava', subtitle: 'Delectable chocolate dessert' },
    { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop', title: 'Specialty Espresso shots', subtitle: '100% organic Arabica blend' },
  ];

  const openLightbox = (idx) => setSelectedIdx(idx);
  const closeLightbox = () => setSelectedIdx(null);

  const nextSlide = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section id="gallery" className="py-24 bg-espresso text-warmwhite relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
            Aesthetic Space
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-warmwhite mt-3">
            West Coast Visual Gallery
          </h2>
          <p className="font-body text-sm font-light text-cream/70 mt-4 tracking-wide">
            A preview of our warm interior, specialty brewing, and mouthwatering culinary offerings.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              onClick={() => openLightbox(idx)}
              className="relative rounded-2xl overflow-hidden group cursor-pointer border border-warmwhite/5 break-inside-avoid shadow-lg bg-coffee-dark"
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.title}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="font-accent text-xs text-caramel tracking-widest uppercase">
                  {img.subtitle}
                </span>
                <h3 className="font-heading text-lg font-semibold text-warmwhite mt-1">
                  {img.title}
                </h3>
                <div className="absolute top-4 right-4 p-2 rounded-full bg-caramel/20 text-caramel border border-caramel/30 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-espresso/95 backdrop-blur-xl flex items-center justify-center p-4"
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-warmwhite/5 text-warmwhite hover:bg-caramel hover:text-espresso transition-colors z-55 border border-warmwhite/10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Previous Button */}
              <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-warmwhite/5 text-warmwhite hover:bg-caramel hover:text-espresso transition-colors z-55 border border-warmwhite/10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Image in Lightbox */}
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
              >
                <img
                  src={images[selectedIdx].src}
                  alt={images[selectedIdx].title}
                  className="max-w-full max-h-[70vh] rounded-xl object-contain shadow-2xl border border-warmwhite/10"
                />
                
                {/* Image Details */}
                <div className="mt-4 text-center">
                  <h4 className="font-heading text-xl font-bold text-warmwhite">
                    {images[selectedIdx].title}
                  </h4>
                  <p className="font-body text-xs text-cream/70 mt-1 uppercase tracking-wider">
                    {images[selectedIdx].subtitle}
                  </p>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-warmwhite/5 text-warmwhite hover:bg-caramel hover:text-espresso transition-colors z-55 border border-warmwhite/10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
