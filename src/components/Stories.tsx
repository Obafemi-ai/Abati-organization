import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { Section } from './Section';
import { NGO_DETAILS } from '../constants';

export const Stories: React.FC = () => {
  return (
    <Section id="stories" className="bg-[#F8F9FA] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">REAL IMPACT</span>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-bold text-[#002147] tracking-tighter leading-[0.9]">Success <br />Stories.</h2>
          </div>
          <p className="text-stone-500 text-lg font-light max-w-sm leading-relaxed">
            Voices from the communities we serve, sharing the transformative power of collective action.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {NGO_DETAILS.successStories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-stone-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all duration-700 group-hover:rotate-12">
                <Quote size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} className="fill-[#F27D26] text-[#F27D26]" />
                  ))}
                </div>
                <p className="text-stone-600 leading-relaxed italic font-light text-xl mb-10">
                  "{story.story}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#002147]/5 flex items-center justify-center text-[#002147] font-bold">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#002147] font-bold text-lg leading-tight">{story.name}</p>
                    <p className="text-stone-400 text-xs uppercase tracking-widest font-bold">{story.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
