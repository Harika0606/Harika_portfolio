import React from 'react';
import { motion } from 'framer-motion';

const certifications = [
  'AI Tools - BE10x',
  'IBM - Gen AI - Watson',
  'AI Internship - Elewayte',
  'TCS iON Career Edge - Young Professional',
];

const Certifications = () => {
  return (
    <section id="certifications" className="relative w-full bg-white py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,42,42,0.08),_transparent_35%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10 md:mb-12"
        >
          <div className="mb-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#ff2a2a] bg-[#ff2a2a]/8 rounded-full px-3 py-1.5 border border-[#ff2a2a]/15">
              Certifications
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-black tracking-tight mb-3">
            Credentials & Achievements
          </h2>
          <p className="text-sm md:text-base text-black/70 max-w-2xl">
            Professional certifications and training completed as part of my learning and development journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {certifications.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-[20px] border border-black/10 bg-[#f8f8f8] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_45px_rgba(255,42,42,0.12)] transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff2a2a] text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-base font-semibold text-black leading-6">{item}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
