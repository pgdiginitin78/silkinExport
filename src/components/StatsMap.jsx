import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const FILLS = [
  '#e8b030', '#d08a18', '#c87818', '#bf6c14',
  '#ca8420', '#d4a428', '#b45e12', '#c98c1e',
  '#aa5610', '#d89424', '#c07020', '#b86818',
  '#e2b030', '#c46a10', '#d09020', '#bb6418',
  '#dba224', '#c56c12', '#e0981c', '#b05e10',
];

const RollingNumber = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.floor(latest).toLocaleString());

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 3,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
};

const StatsMap = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js';
    script.onload = () => {
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
        .then(r => r.json())
        .then(world => {
          const W = 960, H = 500;
          const PAD = 30;

          const proj = d3.geoNaturalEarth1()
            .fitExtent([[PAD, PAD], [W - PAD, H - PAD]], { type: 'Sphere' });

          const path = d3.geoPath().projection(proj);
          const svg = d3.select(svgRef.current);

          svg.selectAll('*').remove();

          const countries = window.topojson.feature(world, world.objects.countries);
          const borders = window.topojson.mesh(world, world.objects.countries, (a, b) => a !== b);

          svg.selectAll('path.country')
            .data(countries.features)
            .join('path')
            .attr('class', 'country')
            .attr('d', path)
            .attr('fill', (_, i) => FILLS[i % FILLS.length])
            .attr('stroke', 'rgba(55,18,4,0.5)')
            .attr('stroke-width', 0.5);

          svg.append('path')
            .datum(borders)
            .attr('d', path)
            .attr('fill', 'none')
            .attr('stroke', 'rgba(45,12,2,0.3)')
            .attr('stroke-width', 0.3);
        });
    };
    document.head.appendChild(script);
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 110% 90% at 50% 48%, #d08828 0%, #a85018 18%, #7c2e0a 42%, #4d1806 68%, #360e02 100%)',
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 960 500"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: 'block', width: '100%', height: 'auto', opacity: 0.78 }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: '10px',
          pointerEvents: 'none',
        }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'inline-block',
            color: '#fff',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            padding: '4px 12px',
            marginBottom: '4px',
          }}
        >
          Our Impact in Numbers
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 800,
            fontSize: 'clamp(52px, 8.5vw, 110px)',
            color: '#fff',
            lineHeight: 1,
            letterSpacing: '-0.01em',
          }}
        >
          <RollingNumber value={11658467} />
        </motion.h2>

        <motion.span
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(14px, 1.8vw, 24px)',
            letterSpacing: '0.3em',
            color: 'rgba(255,255,255,1)',
            textTransform: 'uppercase',
            marginTop: '10px',
          }}
        >
          SILKIN EXPORT
        </motion.span>
      </div>
    </section>
  );
};

export default StatsMap;