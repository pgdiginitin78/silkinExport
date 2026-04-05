import React from 'react';
import { motion } from 'framer-motion';

import HotelTowelImg from "../assets/Hotel & Hospitality Towels.png"
import EverydayTowelImg from "../assets/Everyday Comfort Towels.png"
import DesignerTowelImg from "../assets/Designer & Fashion Towels.png"

const products = [
  {
    title: 'Hotel & Hospitality Towels',
    description:
      'Hotel-grade towels with superior absorbency, softness to keep your premium customers satisfaction over the countless washes.',
    image:HotelTowelImg,
    featured: false,
  },
  {
    title: 'Everyday Comfort Towels',
    description:
      'Everyday comfort towel collections that serve comfort for daily routine with eco-friendly cotton and vibrant lasting colors.',
    image:EverydayTowelImg,
    featured: false,
  },
  {
    title: 'Designer & Fashion Towels',
    description:
      'Elegant fashion-forward towel collections that feature bathrooms with contemporary patterns, rich textures and statement style.',
    image:DesignerTowelImg,
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const Products = () => (
  <section id="collections" className="bg-[#FAFAF8] py-16 sm:py-20 lg:py-24">
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">

      {/* Section label + title */}
      <div className="text-center mb-12">
        <p
          className="uppercase tracking-[3px] mb-3"
          style={{ fontFamily: "'Poppins', sans-serif", fontSize: '11px', fontWeight: 600, color: '#97583E' }}
        >
          Our Collections
        </p>
        <h2
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 42px)', color: '#1E1E1E', letterSpacing: '-0.5px' }}
        >
          Crafted for Excellence
        </h2>
      </div>

      {/* Cards grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {products.map(product => (
          <motion.article
            key={product.title}
            variants={cardVariants}
            className="bg-white rounded-2xl overflow-hidden group"
            style={{ boxShadow: '0 2px 20px rgba(0,0,0,0.07)', border: '1px solid #F0EDE9' }}
          >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ height: '240px' }}>
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3
                className="mb-3"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '16px', color: '#97583E' }}
              >
                {product.title}
              </h3>
              <p
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: '12.5px', color: '#5E5E5E', lineHeight: 1.75 }}
              >
                {product.description}
              </p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Products;
