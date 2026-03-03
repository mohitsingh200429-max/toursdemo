'use client';

import { motion } from 'motion/react';
import { MessageSquare, CalendarCheck, PlaneTakeoff } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare className="w-10 h-10" />,
    title: 'Consultation',
    description: 'Share your travel dreams, preferences, and budget with our expert travel designers.',
    number: '01',
  },
  {
    icon: <CalendarCheck className="w-10 h-10" />,
    title: 'Custom Itinerary',
    description: 'We craft a personalized, detailed itinerary tailored specifically to your desires.',
    number: '02',
  },
  {
    icon: <PlaneTakeoff className="w-10 h-10" />,
    title: 'Enjoy Your Journey',
    description: 'Arrive in India and experience a seamless, unforgettable luxury adventure.',
    number: '03',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-[#1E3A8A] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.2em] text-sm font-medium text-white/80 mb-4 block"
        >
          Simple & Seamless
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-20"
        >
          How It Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 relative">
          
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-white/20 -translate-y-1/2 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 relative group hover:bg-white hover:text-[#1E3A8A] transition-colors duration-500">
                <span className="absolute -top-4 -right-4 text-5xl font-serif font-bold text-white/10 group-hover:text-[#1E3A8A]/10 transition-colors">
                  {step.number}
                </span>
                {step.icon}
              </div>
              
              <h3 className="font-serif text-2xl font-medium mb-4">
                {step.title}
              </h3>
              
              <p className="text-white/80 leading-relaxed font-light max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
