import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Coffee, Smile, Compass, CheckCircle } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Coffee className="w-6 h-6 text-caramel" />,
      title: "Quality Coffee",
      description: "Carefully sourced beans roasted to perfection, delivering rich flavors in every cup.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-caramel" />,
      title: "Fresh Ingredients",
      description: "Delectable bites and snacks prepared fresh daily using local, natural ingredients.",
    },
    {
      icon: <Compass className="w-6 h-6 text-caramel" />,
      title: "Cozy Atmosphere",
      description: "A meticulously styled oasis featuring cozy nooks, warm lamps, and soft vibes.",
    },
    {
      icon: <Smile className="w-6 h-6 text-caramel" />,
      title: "Friendly Service",
      description: "A passionate team dedicated to crafting a warm hospitality experience.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-warmwhite dark:bg-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Assets Block (Left/Right alternating depending on screen) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Elegant Background Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-caramel/30 rounded-2xl hidden md:block" />
            
            {/* Main About Photo */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10 aspect-[4/3] bg-coffee-dark">
              <img
                src="/images/about.jpg"
                alt="Barista pouring a latte art tulip"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Premium dark gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 to-transparent" />
            </div>

            {/* Overlaid Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 glass-card px-6 py-5 rounded-xl z-20 shadow-xl max-w-[200px]"
            >
              <div className="flex items-center space-x-2">
                <span className="font-heading text-3xl font-bold text-caramel">4.4</span>
                <span className="text-yellow-500 text-lg">★</span>
              </div>
              <p className="font-body text-xs font-semibold text-coffee dark:text-cream mt-1 uppercase tracking-wider">
                Google Rating
              </p>
              <p className="font-body text-[10px] text-coffee/60 dark:text-cream/60 uppercase tracking-widest mt-0.5">
                35+ Reviews
              </p>
            </motion.div>
          </motion.div>

          {/* Text Story & Pillars Block */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            {/* Subsection header */}
            <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
              Our Craft & Story
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-coffee dark:text-warmwhite mt-3">
              Crafting Memorable Coffee Moments
            </h2>
            <p className="font-body text-base font-light text-coffee/80 dark:text-cream/80 mt-6 leading-relaxed">
              At **West Coast Coffee House**, we believe coffee is more than just a morning ritual—it is an experience.
              Located in the heart of Pakpattan, our café offers a warm escape from the bustling streets. We bring you
              globally inspired flavors, locally curated ingredients, and a cozy environment tailored for creators,
              professionals, and families.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                  className="flex space-x-4 p-4 rounded-xl hover:bg-coffee/5 dark:hover:bg-warmwhite/5 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 p-2.5 bg-caramel/10 rounded-lg group-hover:bg-caramel/20 transition-all duration-300">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-coffee dark:text-warmwhite">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs text-coffee/70 dark:text-cream/70 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
