import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-warmwhite dark:bg-espresso text-coffee dark:text-warmwhite relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
            Visit & Connect
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-coffee dark:text-warmwhite mt-3">
            We Would Love To Host You
          </h2>
          <p className="font-body text-sm font-light text-coffee/70 dark:text-cream/70 mt-4 tracking-wide">
            Whether you want to reserve a meeting spot, book a special evening, or ask about our ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch mb-16">
          
          {/* Info cards (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Phone Card */}
            <a
              href="tel:03091291111"
              className="flex items-start space-x-5 p-6 rounded-2xl glass-card border border-coffee/10 dark:border-cream/10 bg-white/20 dark:bg-espresso/20 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="p-3.5 bg-caramel/10 rounded-xl text-caramel">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">Call Us Direct</h3>
                <p className="font-body text-sm text-caramel font-semibold mt-1">03091291111</p>
                <p className="font-body text-xs text-coffee/60 dark:text-cream/60 mt-0.5">Click to make a quick call</p>
              </div>
            </a>

            {/* Address Card */}
            <div className="flex items-start space-x-5 p-6 rounded-2xl glass-card border border-coffee/10 dark:border-cream/10 bg-white/20 dark:bg-espresso/20">
              <div className="p-3.5 bg-caramel/10 rounded-xl text-caramel">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">Our Location</h3>
                <p className="font-body text-xs text-coffee/80 dark:text-cream/80 mt-1 leading-relaxed">
                  994G+4HW Main Market, Pine Valley, Pakpattan, Pakistan
                </p>
                <a
                  href="https://maps.google.com/?q=994G+4HW+Main+Market,+Pine+Valley,+Pakpattan,+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-body text-[10px] text-caramel tracking-wider uppercase font-semibold mt-2 hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Timings Card */}
            <div className="flex items-start space-x-5 p-6 rounded-2xl glass-card border border-coffee/10 dark:border-cream/10 bg-white/20 dark:bg-espresso/20">
              <div className="p-3.5 bg-caramel/10 rounded-xl text-caramel">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">Operating Hours</h3>
                <p className="font-body text-xs text-coffee/80 dark:text-cream/80 mt-1">
                  Monday – Sunday: <span className="font-semibold text-caramel">11:00 AM – 12:00 AM</span>
                </p>
                <p className="font-body text-xs text-coffee/60 dark:text-cream/60 mt-0.5">Open every single day of the week</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-between p-8 rounded-3xl bg-coffee/[0.03] dark:bg-warmwhite/[0.02] border border-coffee/10 dark:border-warmwhite/5 shadow-xl"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <CheckCircle2 className="w-16 h-16 text-caramel mb-4 animate-bounce" />
                <h3 className="font-heading text-2xl font-bold">Message Received!</h3>
                <p className="font-body text-sm text-coffee/70 dark:text-cream/70 mt-2 max-w-sm">
                  Thank you for writing to us. Our guest relation coordinator will get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="font-body text-xs font-semibold tracking-wider text-coffee/70 dark:text-cream/70 uppercase block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ahmad Khan"
                      className="w-full bg-white dark:bg-espresso border border-coffee/10 dark:border-warmwhite/10 focus:border-caramel focus:ring-1 focus:ring-caramel rounded-xl px-4 py-3.5 font-body text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold tracking-wider text-coffee/70 dark:text-cream/70 uppercase block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 03091291111"
                      className="w-full bg-white dark:bg-espresso border border-coffee/10 dark:border-warmwhite/10 focus:border-caramel focus:ring-1 focus:ring-caramel rounded-xl px-4 py-3.5 font-body text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs font-semibold tracking-wider text-coffee/70 dark:text-cream/70 uppercase block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-white dark:bg-espresso border border-coffee/10 dark:border-warmwhite/10 focus:border-caramel focus:ring-1 focus:ring-caramel rounded-xl px-4 py-3.5 font-body text-sm outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="font-body text-xs font-semibold tracking-wider text-coffee/70 dark:text-cream/70 uppercase block mb-2">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What would you like to ask or tell us?"
                    className="w-full bg-white dark:bg-espresso border border-coffee/10 dark:border-warmwhite/10 focus:border-caramel focus:ring-1 focus:ring-caramel rounded-xl px-4 py-3.5 font-body text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full font-body text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-coffee to-caramel text-warmwhite py-4 rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-caramel/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Embedded Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden h-[380px] shadow-2xl border border-coffee/10 dark:border-warmwhite/10"
        >
          <iframe
            title="West Coast Coffee House Location Map"
            src="https://maps.google.com/maps?q=994G%2B4HW%20Main%20Market%2C%20Pine%20Valley%2C%20Pakpattan%2C%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-none filter grayscale dark:invert-[0.9] dark:hue-rotate-[180deg]"
            allowFullScreen=""
            loading="lazy"
          />
        </motion.div>

      </div>
    </section>
  );
}
