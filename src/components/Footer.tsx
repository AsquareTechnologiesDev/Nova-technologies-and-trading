import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { CATEGORIES, COMPANY_CONFIG } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#081529] text-white border-t border-[#0B1F3A]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-12 md:items-start">
          {/* Company */}
          <div className="col-span-2 md:col-span-4">
            <Link to="/" className="inline-block">
              <Logo variant="dark" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {COMPANY_CONFIG.heroDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white mb-3 sm:mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-xs sm:space-y-2.5 sm:text-sm">
              <li>
                <Link to="/" className="text-white/70 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/70 transition-colors hover:text-white">
                  Products &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white mb-3 sm:mb-4">
              Products
            </h3>
            <ul className="space-y-2 text-xs sm:space-y-2.5 sm:text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white mb-3 sm:mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-xs leading-relaxed text-white/70 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {COMPANY_CONFIG.companyName}. All rights reserved.</p>
          <p>Technology Infrastructure &amp; Integrated Electronic Systems</p>
        </div>
      </div>
    </footer>
  );
};
