'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

const tours = [
  {
    id: 1,
    title: 'Golden Triangle Tour',
    duration: '6 Days / 5 Nights',
    location: 'Delhi, Agra, Jaipur',
    image: '/images/section/FeaturedTour1.jpg',
    price: 'From $899',
  },
  {
    id: 2,
    title: 'Rajasthan Royal Heritage',
    duration: '10 Days / 9 Nights',
    location: 'Udaipur, Jodhpur, Jaisalmer',
    image: '/images/section/FeaturedTour2.jpg',
    price: 'From $1,499',
  },
  {
    id: 3,
    title: 'Himalayan Escape',
    duration: '8 Days / 7 Nights',
    location: 'Himachal Pradesh',
    image: '/images/section/FeaturedTour3.jpg',
    price: 'From $1,199',
  },
  {
    id: 4,
    title: 'Mystical Uttarakhand',
    duration: '7 Days / 6 Nights',
    location: 'Rishikesh, Nainital, Mussoorie',
    image: '/images/section/FeaturedTour4.jpg',
    price: 'From $999',
  },
  {
    id: 5,
    title: 'Leh Ladakh Expedition',
    duration: '9 Days / 8 Nights',
    location: 'Leh, Nubra, Pangong',
    image: '/images/section/FeaturedTour5.jpg',
    price: 'From $1,599',
  },
  {
    id: 6,
    title: 'Paradise on Earth',
    duration: '6 Days / 5 Nights',
    location: 'Jammu & Kashmir',
    image: '/images/section/FeaturedTour6.jpg',
    price: 'From $1,099',
  },
];

export default function FeaturedTours() {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAF9] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="uppercase tracking-[0.2em] text-sm font-medium text-[#1E3A8A] mb-4 block">
              Curated Experiences
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight">
              Featured Tour Packages
            </h2>
          </div>
          <button className="text-[#1E3A8A] font-medium flex items-center gap-2 hover:gap-4 transition-all pb-2 border-b border-[#1E3A8A]/30 hover:border-[#1E3A8A]">
            View All Tours <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-gray-100"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={tour.image}
                  alt={`${tour.title} - ${tour.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  quality={80}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-900 shadow-sm">
                  {tour.price}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {tour.location}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-gray-900 mb-4 group-hover:text-[#1E3A8A] transition-colors">
                  {tour.title}
                </h3>

                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Explore Details
                  </span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 group-hover:bg-[#1E3A8A] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
