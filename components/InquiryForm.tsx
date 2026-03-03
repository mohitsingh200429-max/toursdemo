'use client';

import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function InquiryForm() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-[#FAFAF9] rounded-[40px] p-10 md:p-20 relative overflow-hidden border border-gray-100 shadow-sm">
          
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#1E3A8A] to-[#065F46]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="uppercase tracking-[0.2em] text-sm font-medium text-[#1E3A8A] mb-4 block">
                Start Your Journey
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight mb-8">
                Let's Plan Your Dream Trip
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed font-light mb-10">
                Fill out the form below, and one of our luxury travel specialists will get back to you within 24 hours to start crafting your bespoke itinerary.
              </p>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1E3A8A] shadow-sm">
                    <span className="font-serif font-medium">1</span>
                  </div>
                  <span className="text-gray-700 font-medium">Share your preferences</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1E3A8A] shadow-sm">
                    <span className="font-serif font-medium">2</span>
                  </div>
                  <span className="text-gray-700 font-medium">Receive a custom proposal</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1E3A8A] shadow-sm">
                    <span className="font-serif font-medium">3</span>
                  </div>
                  <span className="text-gray-700 font-medium">Refine and finalize</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-50"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Interested Destinations</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all text-gray-600">
                    <option value="">Select a destination or tour</option>
                    <option value="golden-triangle">Golden Triangle</option>
                    <option value="rajasthan">Rajasthan</option>
                    <option value="kerala">Kerala Backwaters</option>
                    <option value="himalayas">Himalayas</option>
                    <option value="other">Other / Custom</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all resize-none"
                    placeholder="Tell us about your ideal trip..."
                  />
                </div>
                
                <button 
                  type="button"
                  className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white px-8 py-4 rounded-xl font-medium transition-all shadow-md flex items-center justify-center gap-2 group"
                >
                  Send Inquiry
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
