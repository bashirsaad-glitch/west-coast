import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Ahmad Khan",
      role: "Local Guide",
      rating: 5,
      text: "Hands down the best coffee in Pakpattan! The atmosphere is incredibly premium and feels like a top-tier international coffee house. Their Spanish Latte and Espresso are absolute masterpieces.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Zara Sheikh",
      role: "Food Blogger",
      rating: 5,
      text: "The molten chocolate lava cake is to die for, and the hospitality is outstanding. It is a stunning, cozy space with gorgeous lighting. Perfect for working or chilling with friends.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Muhammad Ali",
      role: "Regular Guest",
      rating: 4,
      text: "West Coast Coffee House has set a new standard for cafes in Pakistan. Extremely clean, delicious chicken club sandwiches, and perfectly balanced cappuccinos. The staff is highly trained.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Sana Fatima",
      role: "Creative Director",
      rating: 5,
      text: "I love the warm luxury aesthetic! The typography and interior styling are gorgeous. It feels premium and welcoming. The Karak cardamom tea and desserts are phenomenal.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleNext = () => {
    setActiveIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="py-24 bg-warmwhite dark:bg-espresso text-coffee dark:text-warmwhite relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 w-[250px] h-[250px] bg-caramel/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Summary Details Panel (Left) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
              Guest Feedback
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight mt-3">
              What Our Customers Say
            </h2>
            <p className="font-body text-sm font-light text-coffee/70 dark:text-cream/70 mt-6 leading-relaxed">
              We strive for excellence in hospitality. Read reviews from coffee lovers and food critics who visited our house in Pakpattan.
            </p>

            {/* Google Rating box */}
            <div className="mt-8 flex items-center space-x-4 p-5 rounded-2xl glass-card border border-coffee/15 dark:border-cream/10 bg-white/20 dark:bg-espresso/20">
              <div className="text-center">
                <span className="font-heading text-4xl font-extrabold text-caramel">4.4</span>
                <span className="text-xs text-coffee/60 dark:text-cream/60 block mt-0.5">out of 5</span>
              </div>
              <div className="h-10 w-[1px] bg-coffee/15 dark:bg-cream/15" />
              <div>
                <div className="flex text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 fill-current ${i < 4 ? 'text-yellow-500' : 'text-yellow-500/30'}`} />
                  ))}
                </div>
                <span className="font-body text-xs font-semibold tracking-wide block uppercase">
                  35 Google Reviews
                </span>
              </div>
            </div>
          </div>

          {/* Testimonial Carousel Panel (Right) */}
          <div className="lg:col-span-8 relative">
            <div className="relative min-h-[320px] md:min-h-[260px] flex items-center">
              
              {/* Review Card Layout */}
              <div className="w-full relative overflow-hidden bg-coffee/[0.03] dark:bg-warmwhite/[0.02] border border-coffee/10 dark:border-warmwhite/5 rounded-3xl p-8 md:p-10 shadow-xl">
                {/* Floating quote bubble */}
                <div className="absolute top-6 right-8 text-caramel/20">
                  <MessageSquare className="w-16 h-16 stroke-[1.5]" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                  {/* Customer Image */}
                  <img
                    src={reviews[activeIdx].image}
                    alt={reviews[activeIdx].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-caramel shadow-md"
                  />
                  
                  <div className="flex-1">
                    {/* Stars */}
                    <div className="flex text-yellow-500 justify-center md:justify-start mb-2">
                      {[...Array(reviews[activeIdx].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current text-yellow-500" />
                      ))}
                    </div>

                    {/* Review text */}
                    <blockquote className="font-body text-sm md:text-base font-light italic leading-relaxed text-coffee/80 dark:text-cream/90">
                      "{reviews[activeIdx].text}"
                    </blockquote>

                    {/* Review Author */}
                    <div className="mt-4">
                      <cite className="font-heading text-lg font-bold not-italic text-coffee dark:text-warmwhite">
                        {reviews[activeIdx].name}
                      </cite>
                      <span className="font-body text-[10px] tracking-widest text-caramel uppercase block mt-0.5">
                        {reviews[activeIdx].role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Slider controls */}
            <div className="flex items-center justify-between mt-6 px-4">
              {/* Indicator dots */}
              <div className="flex space-x-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIdx === idx ? 'w-6 bg-caramel' : 'w-2.5 bg-coffee/20 dark:bg-warmwhite/20'
                    }`}
                  />
                ))}
              </div>

              {/* Navigation arrows */}
              <div className="flex space-x-3">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full border border-coffee/15 dark:border-cream/15 hover:bg-caramel hover:text-espresso transition-colors text-coffee dark:text-warmwhite"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full border border-coffee/15 dark:border-cream/15 hover:bg-caramel hover:text-espresso transition-colors text-coffee dark:text-warmwhite"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
