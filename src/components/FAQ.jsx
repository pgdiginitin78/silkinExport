import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { 
    q: "What products does Silkin Export offer?", 
    a: "We specialize in high-end towels including Hotel & Hospitality collections, Everyday Comfort ranges, and Designer/Fashion series, all crafted for global export." 
  },
  { 
    q: "Do you provide custom branding or private labeling?", 
    a: "Yes, we offer comprehensive customization services, including custom weaving, embroidery, and private labeling to align with your brand's identity." 
  },
  { 
    q: "What is your typical lead time for bulk orders?", 
    a: "Lead times vary based on order volume and customization requirements, but we typically fulfill standard export orders within 45-60 days." 
  },
  { 
    q: "Are your production practices sustainable?", 
    a: "Absolutely. We utilize eco-friendly cotton and adhere to strict environmental standards during our weaving and dyeing processes." 
  }
];

const FAQItem = ({ q, a, isOpen, toggle }) => (
  <div className="border-b border-gray-200 py-6 last:border-0">
    <button 
      className="w-full flex items-center justify-between text-left group cursor-pointer"
      onClick={toggle}
    >
      <span className={`text-xl sm:text-2xl font-bold transition-colors font-poppins ${isOpen ? 'text-[#97583E]' : 'text-black'}`}>
        {q}
      </span>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-[#97583E] text-white rotate-180' : 'bg-gray-100 text-[#97583E]'}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <p className="mt-4 text-[#666] leading-relaxed text-sm sm:text-base font-poppins pr-12 ">
            {a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <label className="text-[#97583E] uppercase tracking-widest text-xs font-bold font-poppins block mb-3 text-center">Support</label>
        <h2 className="text-3xl sm:text-5xl font-bold text-black text-center mb-16 italic font-playfair">Frequently Asked Questions</h2>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100"
        >
          {faqs.map((f, i) => (
            <FAQItem 
              key={i} 
              q={f.q} 
              a={f.a} 
              isOpen={openIdx === i} 
              toggle={() => setOpenIdx(openIdx === i ? -1 : i)} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
