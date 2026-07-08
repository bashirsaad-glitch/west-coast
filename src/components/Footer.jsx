import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';
import { LogoHorizontal } from './Logo';

const Instagram = ({ className }) => (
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-warmwhite border-t border-warmwhite/5 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative gradient light */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-coffee/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Bio */}
          <div className="flex flex-col space-y-4">
            <a href="#home" className="flex items-center group">
              <LogoHorizontal />
            </a>
            <p className="font-body text-xs font-light text-cream/70 leading-relaxed max-w-sm">
              Crafting premium hospitality, specialty coffees, and unforgettable memories in Pakpattan. A top-tier escape for coffee aficionados and dessert lovers alike.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.instagram.com/westcoast.coffeehouse"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-warmwhite/5 hover:bg-caramel hover:text-espresso text-caramel transition-colors border border-warmwhite/10"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-heading text-base font-bold text-caramel tracking-wider uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 font-body text-xs font-medium tracking-wider text-cream/70 uppercase">
              <li>
                <a href="#home" className="hover:text-caramel transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-caramel transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-caramel transition-colors">Menu Menu</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-caramel transition-colors">Our Craft</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-caramel transition-colors">Gallery</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialties */}
          <div>
            <h4 className="font-heading text-base font-bold text-caramel tracking-wider uppercase mb-5">
              Our Highlights
            </h4>
            <ul className="space-y-3 font-body text-xs font-light text-cream/70">
              <li>Specialty Hot Lattes</li>
              <li>Signature Cold Brews</li>
              <li>Organic Karak Tea</li>
              <li>Molten Chocolate Cakes</li>
              <li>Club Sandwiches & Burgers</li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-bold text-caramel tracking-wider uppercase mb-1">
              Contact Details
            </h4>
            <ul className="space-y-4 font-body text-xs font-light text-cream/70">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-caramel mt-0.5 flex-shrink-0" />
                <a href="tel:03091291111" className="hover:text-caramel transition-colors">
                  03091291111
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-caramel mt-0.5 flex-shrink-0" />
                <span>994G+4HW Main Market, Pine Valley, Pakpattan, Pakistan</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-caramel mt-0.5 flex-shrink-0" />
                <span>info@westcoastcoffeehouse.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 mt-8 border-t border-warmwhite/5 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 font-body text-[10px] tracking-widest text-cream/40 uppercase">
          <p>© {currentYear} West Coast Coffee House. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <a href="#home" className="hover:text-caramel transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-caramel transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
