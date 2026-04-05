import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import heroTowel from '../assets/hero-towel.png';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      if (!isMobile) {
        setMousePosition({
          x: (e.clientX / window.innerWidth) * 20,
          y: (e.clientY / window.innerHeight) * 20,
        });
      }
    };

    const handleScroll = () => {
      setParallaxOffset(window.scrollY * (isMobile ? 0.3 : 0.5));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  return (
    <section className="relative w-full overflow-hidden pt-16 sm:pt-20 md:pt-24" style={{ minHeight: '100svh' }}>
      {/* Background Container with Effects */}
      <div className="absolute inset-0 z-0">
        {/* Base Image with Parallax */}
        <motion.div
          className="absolute inset-0"
          style={{
            y: parallaxOffset,
          }}
        >
          <img
            src={heroTowel}
            alt="Luxury premium towels"
            className="w-full h-full object- object-center"
            loading="eager"
          />
        </motion.div>

        {/* Gradient Overlay - Mobile first, more coverage on mobile */}
        <div
          className="absolute inset-0"
          style={{
            background: isMobile
              ? 'linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.15) 100%)'
              : 'linear-gradient(90deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0.05) 100%)',
          }}
        />

        {/* Vignette Effect - Darker edges for focus */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0.2) 100%)',
          }}
        />

        {/* Soft Glow Overlay - follows mouse (desktop only) */}
        {!isMobile && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
              x: mousePosition.x,
              y: mousePosition.y,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 30 }}
          />
        )}

        {/* Bottom Shadow Fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 sm:h-1/3 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 100%)',
          }}
        />
      </div>

      {/* Content Container */}
      <div
        className="relative z-10 w-full h-full flex items-center"
        style={{ minHeight: 'calc(100svh - 64px)' }}
      >
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="w-full max-w-xl sm:max-w-2xl lg:max-w-2xl"
          >
            {/* Heading */}
            <h1
              className="leading-tight sm:leading-tight md:leading-[1.12] mb-4 sm:mb-5 md:mb-6 relative"
              style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
            >
              <span
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold"
                style={{
                  color: '#97583E',
                  textShadow: '0 2px 8px rgba(151, 88, 62, 0.15)',
                }}
              >
                Silkin Export
              </span>
              <span
                className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-1 sm:mt-2"
                style={{
                  color: '#2B1A0F',
                  textShadow: '0 2px 8px rgba(43, 26, 15, 0.1)',
                }}
              >
                – Feel the Touch of Luxury.
              </span>
            </h1>

            {/* Description */}
            <p
              className="mb-6 sm:mb-7 md:mb-8 leading-relaxed sm:leading-relaxed md:leading-[1.75] relative text-sm sm:text-base md:text-base"
              style={{
                color: '#3B3B3B',
                textShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              Experience premium quality towels that combine smooth textures,
              fine craftsmanship, and timeless elegance. Every product delivers
              comfort and luxury you can feel.
            </p>

            {/* CTA Button */}
            <motion.a
              href="#collections"
              whileHover={{
                scale: isMobile ? 1 : 1.04,
                backgroundColor: '#7A3F26',
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center px-6 sm:px-8 md:px-9 py-3 sm:py-3 md:py-4 rounded-lg font-semibold text-sm sm:text-base text-white transition-all duration-300 touch-manipulation active:scale-95"
              style={{
                background: '#97583E',
                boxShadow: '0 4px 16px rgba(151, 88, 62, 0.25)',
                letterSpacing: '0.3px',
              }}
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;