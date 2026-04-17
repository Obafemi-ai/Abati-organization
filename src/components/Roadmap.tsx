import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Section } from './Section';
import { NGO_DETAILS } from '../constants';

export const Roadmap: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  return (
    <Section id="roadmap" className="bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-10 md:mb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#F27D26]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">FUTURE PLANNING</span>
            <span className="w-8 h-px bg-[#F27D26]" />
          </motion.div>
          <h2 className="text-6xl font-serif font-bold text-[#002147] mb-6 tracking-tighter">Strategic Roadmap.</h2>
          <p className="text-stone-500 text-lg font-light uppercase tracking-[0.2em]">Our projected milestones for the next decade.</p>
        </div>
        
        <div className="relative space-y-8 md:space-y-16">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-100 -translate-x-1/2 hidden md:block">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-[#F27D26] origin-top"
              style={{ 
                height: '100%',
                scaleY: useSpring(useTransform(scrollYProgress, [0.6, 0.9], [0, 1]), { stiffness: 100, damping: 30 })
              }}
            />
          </div>
          
          {NGO_DETAILS.roadmap.map((item, index) => (
            <div key={index} className={`relative flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  type: "spring",
                  stiffness: 50,
                  damping: 20,
                  delay: index * 0.1 
                }}
                className={`relative z-10 p-8 md:p-12 rounded-[3rem] border w-full md:w-[45%] transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] ${item.isDark ? 'bg-[#002147] text-white border-[#002147]' : 'bg-[#F8F9FA] border-stone-50 hover:bg-white'}`}
              >
                <div className={`text-5xl font-serif font-bold mb-6 tracking-tighter ${item.isDark ? 'text-[#F27D26]' : 'text-stone-300'}`}>
                  {item.year}
                </div>
                <div>
                  <h4 className={`text-3xl font-bold mb-4 tracking-tight ${item.isDark ? 'text-white' : 'text-[#002147]'}`}>{item.title}</h4>
                  <p className={`text-lg leading-relaxed font-light ${item.isDark ? 'text-white/60' : 'text-stone-500'}`}>{item.desc}</p>
                </div>
              </motion.div>
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`hidden md:flex w-12 h-12 rounded-full items-center justify-center absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-white border-8 shadow-sm z-20 ${item.isDark ? 'border-[#F27D26]' : 'border-stone-50'}`}
              >
                <div className={`w-2 h-2 rounded-full ${item.isDark ? 'bg-[#F27D26]' : 'bg-stone-300'}`} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
