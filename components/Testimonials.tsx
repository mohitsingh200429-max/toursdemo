'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    location: 'London, UK',
    image: '/images/clients/sarah.jpg',
    text: 'Our Golden Triangle tour was nothing short of magical. The attention to detail, the premium accommodations, and our incredible guide made it the trip of a lifetime.',
  },
  {
    name: 'Michael Chen',
    location: 'Sydney, Australia',
    image: '/images/clients/michael.jpg',
    text: 'From the bustling streets of Delhi to the serene backwaters of Kerala, every moment was perfectly orchestrated. Highly recommend their personalized service.',
  },
  {
    name: 'Emma & David',
    location: 'New York, USA',
    image: '/images/clients/emma.jpg',
    text: 'We booked our honeymoon tour to Rajasthan. The royal treatment we received at every heritage hotel was beyond our expectations. Truly a 5-star experience.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAF9] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.2em] text-sm font-medium text-[#1E3A8A] mb-4 block"
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight"
          >
            What Our Travelers Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-100 group-hover:text-[#1E3A8A]/10 transition-colors duration-500" />

              <p className="text-gray-600 leading-relaxed font-light italic mb-8 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} testimonial`}
                    fill
                    sizes="56px"
                    className="object-cover"
                    quality={75}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{testimonial.name}</h4>
                  <span className="text-sm text-gray-500">{testimonial.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
