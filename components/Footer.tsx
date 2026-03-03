'use client';

import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-medium tracking-wide">
              Premium Indian Tours
            </h3>
            <p className="text-gray-400 font-light leading-relaxed max-w-sm">
              Crafting unforgettable luxury travel experiences across the diverse landscapes of India. Your journey, our passion.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 uppercase tracking-wider text-gray-300">
              Quick Links
            </h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Tours</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Destinations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Travel Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 uppercase tracking-wider text-gray-300">
              Popular Tours
            </h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Golden Triangle</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rajasthan Heritage</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kerala Backwaters</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Himalayan Escape</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Goa Retreat</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6 uppercase tracking-wider text-gray-300">
              Contact Info
            </h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
                <span>123 Luxury Lane, Connaught Place, New Delhi, India 110001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#1E3A8A] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#1E3A8A] shrink-0" />
                <span>hello@premiumindiantours.com</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 font-light">
          <p>&copy; {new Date().getFullYear()} Premium Indian Tours. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
