import React from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen } from 'lucide-react';
import { Section } from './Section';
import { StatItem } from './StatItem';

export const Orchard: React.FC = () => {
  return (
    <Section id="orchard" className="bg-[#002147] text-white relative overflow-hidden py-16 md:py-32">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#F27D26_0%,transparent_50%)] blur-[120px] -translate-y-1/2" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">FLAGSHIP INITIATIVE</span>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-bold mb-10 leading-[0.9] tracking-tighter">The Academic <br />Orchard.</h2>
            <p className="text-blue-100/70 text-xl mb-8 md:mb-16 leading-relaxed font-light max-w-lg">
              A flagship initiative designed to cultivate intellectual growth through "Mentorship Circles" and "Resource Hubs." We provide the fertile ground where knowledge meets practical application.
            </p>
            
            <div className="grid grid-cols-2 gap-6 md:gap-12">
              <StatItem value={2500} label="Lives Transformed" suffix="+" />
              <StatItem value={15} label="Communities Served" suffix="+" />
            </div>
          </motion.div>
          
          <div className="space-y-8">
            <motion.div 
              whileHover={{ x: 15, backgroundColor: "rgba(255,255,255,0.08)" }}
              className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 transition-all duration-500 group"
            >
              <div className="flex gap-8">
                <div className="w-16 h-16 rounded-2xl bg-[#F27D26]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F27D26] group-hover:rotate-6 transition-all duration-500">
                  <Users size={32} className="text-[#F27D26] group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-2xl mb-4 tracking-tight">Mentorship Circles</h4>
                  <p className="text-base text-blue-100/60 leading-relaxed font-light">Connecting veterans of industry with emerging scholars for one-on-one career and academic guidance.</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ x: 15, backgroundColor: "rgba(255,255,255,0.08)" }}
              className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 transition-all duration-500 group"
            >
              <div className="flex gap-8">
                <div className="w-16 h-16 rounded-2xl bg-[#F27D26]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F27D26] group-hover:rotate-6 transition-all duration-500">
                  <BookOpen size={32} className="text-[#F27D26] group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-2xl mb-4 tracking-tight">Resource Hubs</h4>
                  <p className="text-base text-blue-100/60 leading-relaxed font-light">Digital and physical libraries stocked with curriculum-essential textbooks and research materials.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
};
