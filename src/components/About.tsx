import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, Target } from 'lucide-react';
import { Section } from './Section';

export const About: React.FC = () => {
  return (
    <Section id="about" className="bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F27D26]">
                OUR STORY
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-bold text-[#002147] mb-10 leading-[0.9] tracking-tighter">
              Rooted in <br />Academic <br />Integrity.
            </h2>
            <div className="relative mt-20 hidden lg:block">
              <div className="w-80 h-80 rounded-full border border-stone-50 absolute -top-20 -left-20 animate-[spin_20s_linear_infinite]" />
              <div className="w-64 h-64 rounded-[3rem] bg-[#F8F9FA] relative z-10 flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-500 shadow-inner">
                <Award size={64} className="text-[#F27D26]" />
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <p className="text-2xl md:text-3xl text-stone-700 leading-snug font-serif italic border-l-4 border-[#F27D26] pl-8">
              "The Obafemi Abati Foundation is more than a philanthropic organization; it is a repository of shared human values."
            </p>
            <div className="space-y-8 text-stone-500 text-lg leading-relaxed font-light">
              <p>
                Born from a desire to bridge the gap between potential and opportunity, we foster an environment where intellectual curiosity meets communal responsibility. Our narrative is one of resilience and transformation.
              </p>
              <p>
                For years, we have worked silently at the intersection of education and social welfare, ensuring that the legacy of Obafemi Abati — a legacy of service, discipline, and scholarly rigor — continues to inspire future generations of Nigerian leaders.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8 pt-12">
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-10 bg-[#F8F9FA] rounded-[2rem] border border-transparent hover:border-stone-200 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#F27D26] group-hover:text-white transition-all">
                  <BookOpen size={24} />
                </div>
                <h4 className="font-bold text-xl text-[#002147] mb-3 tracking-tight">Our Mission</h4>
                <p className="text-sm text-stone-500 leading-relaxed">To empower vulnerable populations through structured educational mentorship and community development frameworks.</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-10 bg-[#F8F9FA] rounded-[2rem] border border-transparent hover:border-stone-200 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#F27D26] group-hover:text-white transition-all">
                  <Target size={24} />
                </div>
                <h4 className="font-bold text-xl text-[#002147] mb-3 tracking-tight">Our Vision</h4>
                <p className="text-sm text-stone-500 leading-relaxed">A society where every individual, regardless of socioeconomic standing, has access to the tools of intellectual and economic liberation.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
