import React from 'react';
import { motion } from 'framer-motion';

export default function SignatureExperience() {
  const experiences = [
    {
      tag: "The Craft",
      title: "Freshly Brewed Specialty Coffee",
      description: "Our beans are sourced from the world's finest organic coffee plantations, roasted to unlock their complex flavor profiles, and prepared by our certified baristas using world-class equipment. Experience coffee the way it was meant to be enjoyed.",
      image: "/images/about.jpg",
      alt: "Barista pouring latte art"
    },
    {
      tag: "The Space",
      title: "A Cozy, Relaxing Atmosphere",
      description: "Step away from the noise and sink into one of our plush leather armchairs. West Coast Coffee House is architecturally designed with warm timber finishes, rich black marble, low golden lighting, and live greenery. It is the perfect place to write, read, meet, or reflect.",
      image: "/images/interior.jpg",
      alt: "Cozy cafe lounge seating"
    },
    {
      tag: "The Taste",
      title: "Delectable Meals & Artisanal Desserts",
      description: "From our signature molten chocolate lava cakes served with premium vanilla gelato to our fresh, gourmet club sandwiches, every plate is crafted with visual elegance and robust flavor. We source organic, local produce for all our savory bites.",
      image: "/images/plate.jpg",
      alt: "Luxury dessert plate"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-warmwhite dark:bg-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
            Signature Experience
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-coffee dark:text-warmwhite mt-3">
            More Than Just A Café
          </h2>
          <p className="font-body text-sm font-light text-coffee/70 dark:text-cream/70 mt-4 tracking-wide">
            We cultivate a multi-sensory journey from the moment you step through our doors in Pakpattan.
          </p>
        </div>

        {/* Experience List - Alternating Layout */}
        <div className="space-y-24">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={exp.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Visual Block (Order shifts on large screens) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="relative group">
                    {/* Shadow Decorator */}
                    <div className="absolute inset-0 bg-caramel/10 rounded-2xl transform translate-x-3 translate-y-3 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-500" />
                    
                    {/* Main Image */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-coffee-dark z-10 border border-coffee/10 dark:border-cream/10">
                      <img
                        src={exp.image}
                        alt={exp.alt}
                        className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </motion.div>

                {/* Text Block */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="font-accent text-sm tracking-[0.25em] text-caramel uppercase font-semibold">
                    {exp.tag}
                  </span>
                  <h3 className="font-heading text-2xl md:text-4xl font-bold tracking-tight text-coffee dark:text-warmwhite mt-3">
                    {exp.title}
                  </h3>
                  <p className="font-body text-base font-light text-coffee/80 dark:text-cream/80 mt-6 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="inline-flex items-center space-x-2 font-body text-xs font-semibold tracking-widest uppercase text-caramel hover:text-coffee dark:hover:text-warmwhite transition-colors"
                    >
                      <span>Explore this lifestyle</span>
                      <span className="text-lg">→</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
