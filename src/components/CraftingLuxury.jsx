import React from 'react';
import { motion } from 'framer-motion';
import CraftingLuxuryImg from "../assets/Crafting luxury towels.png"

const CraftingLuxury = () => {
  return (
    <>
      <section className="py-12 sm:py-16 md:py-20 px-4 md:px-10 lg:py-24 bg-stone-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full lg:flex-1 relative"
            >

              <div className="relative rounded-3xl overflow-hidden shadow-md ">
                <img
                  src={CraftingLuxuryImg}
                  alt="Crafting luxury towels"
                  className="w-full h-80 sm:h-96 md:h-[500px] object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:flex-1"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-tight text-gray-800 mb-2">
                Crafting Luxury
              </h1>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-tight text-amber-700 mb-8 sm:mb-10">
                Since 2025
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-base sm:text-lg leading-relaxed text-gray-600">
                  Silkin Export is a globally trusted name in premium towel exports. We craft towels that embody elegance, superior softness, and lasting performance. Each towel is made from the finest materials — premium cotton from renowned sources — ensuring exceptional quality, with every batch maintaining outstanding quality.
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-gray-600">
                  Our collections cover luxury hospitality and refined everyday living across the world. We take pride in craftsmanship that transforms simple textiles into extraordinary experiences.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 md:py-20 px-4 md:px-10 lg:py-24 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full lg:flex-1 relative"
            >
       

              <div className="relative z-10">
                <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#984F1B] mb-6">
                  Why Choose Us
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-tight text-gray-900 mb-8 sm:mb-10">
                  Grow Your Collection
                </h2>

                <div className="space-y-5 sm:space-y-6">
                  <p className="text-base sm:text-lg leading-relaxed text-gray-600">
                    Silkin Export delivers premium quality towels with a perfect blend of softness, absorbency, and durability. Our commitment to excellence in material selection and craftsmanship ensures every product meets the highest standards.
                  </p>

                  <p className="text-base sm:text-lg leading-relaxed text-gray-600">
                    We bring global reach with cultural relevance, curating the perfect towel experience for markets around the world.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:flex-1 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md lg:max-w-none">
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#D28D2D] rounded-full opacity-70"></div>
                <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-[#D28D2D] rounded-2xl opacity-70"></div>

                <div className="relative w-full rounded-2xl overflow-hidden">
                  <img
                    src={CraftingLuxuryImg}
                    alt="Grow your collection"
                    className="w-full h-80 sm:h-96 lg:h-[480px] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
};

export default CraftingLuxury;