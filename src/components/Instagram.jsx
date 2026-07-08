import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';

const InstaIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Instagram() {
  const posts = [
    { src: '/images/about.jpg', likes: '243', comments: '18' },
    { src: '/images/interior.jpg', likes: '189', comments: '12' },
    { src: '/images/plate.jpg', likes: '312', comments: '25' },
    { src: '/images/hero.jpg', likes: '298', comments: '22' }
  ];

  return (
    <section className="py-24 bg-espresso text-warmwhite relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-1/2 right-0 w-[200px] h-[200px] bg-caramel/5 rounded-full blur-[85px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <InstaIcon className="w-10 h-10 text-caramel mx-auto mb-4" />
          <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
            Social Connection
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-warmwhite mt-2">
            Follow Our Journey
          </h2>
          <p className="font-body text-sm font-light text-cream/70 mt-3 tracking-wide">
            Join our community on Instagram for daily dose of specialty caffeine, dessert creations, and upcoming events.
          </p>
          <a
            href="https://www.instagram.com/westcoast.coffeehouse"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-semibold tracking-widest text-caramel hover:text-warmwhite transition-colors block mt-2 underline uppercase"
          >
            @westcoast.coffeehouse
          </a>
        </div>

        {/* Mock Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
          {posts.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://www.instagram.com/westcoast.coffeehouse"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative aspect-square rounded-2xl overflow-hidden group shadow-lg border border-warmwhite/5 bg-coffee-dark"
            >
              {/* Photo */}
              <img
                src={post.src}
                alt="Instagram preview"
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
              />
              
              {/* Instagram overlay (Hover) */}
              <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 z-10">
                <div className="flex items-center space-x-1.5 text-warmwhite">
                  <Heart className="w-5 h-5 fill-current text-caramel" />
                  <span className="font-body text-sm font-semibold">{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-warmwhite">
                  <MessageCircle className="w-5 h-5 fill-current text-caramel" />
                  <span className="font-body text-sm font-semibold">{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="https://www.instagram.com/westcoast.coffeehouse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 font-body text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-coffee to-caramel text-warmwhite px-8 py-4 rounded-full shadow-lg hover:shadow-caramel/15 hover:-translate-y-0.5 transition-all duration-300"
          >
            <InstaIcon className="w-4 h-4" />
            <span>Follow Us on Instagram</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
