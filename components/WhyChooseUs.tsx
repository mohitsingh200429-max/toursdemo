'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Map, HeartHandshake, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Map className="w-8 h-8" />,
    title: 'Expert Local Guides',
    description: 'Discover hidden gems and authentic experiences with our knowledgeable, passionate local experts.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Secure & Reliable',
    description: 'Travel with peace of mind. We ensure top-tier safety standards and 24/7 on-ground support.',
  },
  {
    icon: <HeartHandshake className="w-8 h-8" />,
    title: 'Personalized Service',
    description: 'Every itinerary is crafted to your preferences, ensuring a journey that is uniquely yours.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Premium Stays',
    description: 'Rest in handpicked luxury accommodations that reflect the heritage and comfort of India.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FAFAF9] rounded-l-[100px] -z-10 hidden lg:block" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <span className="uppercase tracking-[0.2em] text-sm font-medium text-[#1E3A8A] mb-4 block">
              The Premium Difference
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight mb-8">
              Why Travel With Us?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-10 font-light">
              We don't just organize tours; we craft unforgettable memories. With over a decade of experience in luxury travel across India, we understand the nuances of creating the perfect journey.
            </p>
            
            <button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg shadow-[#1E3A8A]/20">
              Learn More About Us
            </button>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-[#FAFAF9] p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#1E3A8A] shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-light text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
