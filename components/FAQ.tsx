'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is the best time to visit India?',
    answer: 'The best time to visit India is generally between October and March when the weather is cooler and drier. However, the ideal time depends on the specific regions you plan to visit. For example, the Himalayas are best visited from April to June.',
  },
  {
    question: 'Do I need a visa to travel to India?',
    answer: 'Yes, most foreign nationals require a visa to enter India. The e-Visa facility is available for citizens of many countries and is the most convenient way to obtain a tourist visa.',
  },
  {
    question: 'Are your tours customizable?',
    answer: 'Absolutely. While we offer curated packages, all our itineraries can be fully customized to suit your preferences, travel style, and budget. Our travel designers will work with you to create your perfect trip.',
  },
  {
    question: 'What level of accommodation do you provide?',
    answer: 'We specialize in premium and luxury travel. Our accommodations range from 4-star boutique hotels to 5-star luxury resorts, heritage palaces, and luxury camps, carefully selected for their quality, location, and service.',
  },
  {
    question: 'Is it safe to travel in India?',
    answer: 'Yes, India is generally safe for tourists. However, like any travel destination, it is important to take standard precautions. Our tours include private transportation, expert local guides, and 24/7 support to ensure your safety and comfort.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            Got Questions?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={`w-full text-left px-8 py-6 rounded-2xl flex items-center justify-between transition-all duration-300 ${
                  openIndex === index
                    ? 'bg-white shadow-md border border-gray-100'
                    : 'bg-white/50 hover:bg-white border border-transparent hover:border-gray-100'
                }`}
              >
                <span className="font-serif text-xl font-medium text-gray-900">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#1E3A8A] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 py-6 text-gray-600 font-light leading-relaxed bg-white/50 rounded-b-2xl -mt-4 pt-8 border border-t-0 border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
