'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#"
            className={`font-serif text-2xl font-medium tracking-wide transition-colors ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            Premium Indian Tours
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-[#1E3A8A] ${
                isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              Destinations
            </a>
            <a
              href="#"
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-[#1E3A8A] ${
                isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              Tours
            </a>
            <a
              href="#"
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-[#1E3A8A] ${
                isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              About
            </a>
            <button
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                isScrolled
                  ? 'bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90 shadow-md'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              Plan Your Trip
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden flex flex-col items-center gap-8"
          >
            <a
              href="#"
              className="text-2xl font-serif text-gray-900 hover:text-[#1E3A8A] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Destinations
            </a>
            <a
              href="#"
              className="text-2xl font-serif text-gray-900 hover:text-[#1E3A8A] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tours
            </a>
            <a
              href="#"
              className="text-2xl font-serif text-gray-900 hover:text-[#1E3A8A] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <button
              className="mt-8 w-full max-w-xs bg-[#1E3A8A] text-white px-8 py-4 rounded-full font-medium shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Plan Your Trip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
