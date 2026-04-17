import React from 'react';
import { motion } from 'motion/react';
import { Section } from './Section';

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070", title: "Support for the Less Privileged" },
  { url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2070", title: "Educational Mentorship" },
  { url: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070", title: "Community Building" },
  { url: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=2070", title: "Vocational Skills" },
];

export const Gallery: React.FC = () => {
  return (
    <Section className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F27D26]">ACTION IN FOCUS</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl font-serif font-bold text-[#002147] tracking-tighter"
            >
              Mission in Action.
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group cursor-pointer"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002147] via-transparent to-transparent opacity-60 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white font-bold text-lg tracking-tight leading-tight">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
