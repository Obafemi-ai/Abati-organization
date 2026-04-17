import React from 'react';
import { motion } from 'motion/react';
import { Section } from './Section';
import { NGO_DETAILS } from '../constants';

export const Pillars: React.FC = () => {
  return (
    <Section id="aims" className="bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F27D26]">STRATEGIC FOCUS</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl font-serif font-bold text-[#002147] tracking-tighter"
            >
              Five Pillars of Impact
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-stone-500 text-lg font-light max-w-xs leading-relaxed"
          >
            Strategic objectives designed to create systemic change across Nigerian communities.
          </motion.p>
        </div>
        
        <div className="grid md:grid-cols-12 gap-8">
          {NGO_DETAILS.pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: pillar.delay, duration: 0.8 }}
              whileHover={{ y: -12 }}
              className={`${pillar.isLarge ? 'md:col-span-8' : 'md:col-span-4'} h-full group`}
            >
              <div className={`${pillar.color || 'bg-white'} ${pillar.textColor || 'text-stone-900'} rounded-[2.5rem] p-8 md:p-12 h-full shadow-sm flex flex-col relative overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
                {pillar.image && (
                  <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-30 transition-all duration-700 group-hover:scale-110">
                    <img src={pillar.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${pillar.textColor === 'text-white' ? 'bg-white/10' : 'bg-stone-50'}`}>
                  {React.cloneElement(pillar.icon as React.ReactElement, { size: 32, className: pillar.textColor === 'text-white' ? 'text-white' : 'text-[#F27D26]' })}
                </div>
                <h4 className="text-3xl font-serif font-bold mb-6 tracking-tight">{pillar.title}</h4>
                <p className={`text-lg leading-relaxed font-light ${pillar.textColor === 'text-white' ? 'text-white/70' : 'text-stone-500'}`}>
                  {pillar.desc}
                </p>
                <div className="mt-auto pt-12">
                  <div className={`h-1.5 w-16 rounded-full transition-all duration-700 group-hover:w-full ${pillar.textColor === 'text-white' ? 'bg-white/20' : 'bg-[#F27D26]/20'}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
