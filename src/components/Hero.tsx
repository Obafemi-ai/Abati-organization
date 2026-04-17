import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart, Sparkles, Quote } from 'lucide-react';
import { Section } from './Section';
import { NGO_DETAILS } from '../constants';

interface HeroProps {
  heroY: any;
  heroOpacity: any;
}

export const Hero: React.FC<HeroProps> = ({ heroY, heroOpacity }) => {
  return (
    <Section className="pt-24 pb-16 md:pt-48 md:pb-32 bg-[#F8F9FA] relative overflow-hidden min-h-screen flex items-center">
      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }}
        className="absolute top-20 right-[-10%] w-[60%] h-[80%] bg-white skew-x-[-12deg] transform -z-0 shadow-2xl rounded-[4rem]" 
      />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-px bg-[#F27D26]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">
              ESTABLISHED {NGO_DETAILS.registration}
            </span>
          </div>
          <h1 className="text-7xl md:text-9xl font-serif font-bold tracking-tighter mb-10 leading-[0.85] text-[#002147]">
            Legacy <br />
            <span className="italic font-normal text-[#F27D26] relative inline-block">
              Defined
              <motion.svg 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute -bottom-4 left-0 w-full h-4 text-[#F27D26]/30" viewBox="0 0 100 10" preserveAspectRatio="none"
              >
                <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="6" />
              </motion.svg>
            </span> <br />
            by Action.
          </h1>
          <p className="text-xl text-stone-500 mb-12 max-w-lg leading-relaxed font-light">
            Upholding the legacy of excellence through community empowerment and scholarly advancement. Dedicated to the principle of <span className="font-bold text-stone-800">"One for all, all for one"</span>.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <a href="#about" className="group px-10 py-5 bg-[#002147] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#003366] transition-all flex items-center gap-3 shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Our Mission
              <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a href="#donate" className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#002147] hover:text-[#F27D26] transition-colors">
              <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-[#F27D26] transition-colors">
                <Heart size={16} className="group-hover:fill-[#F27D26] transition-all" />
              </div>
              Support Us
            </a>
          </div>
        </motion.div>
        
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
            className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-[16px] border-white relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2013" 
              alt="Obafemi Abati Foundation Hero" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center p-4 border border-stone-50"
          >
            <div className="text-center">
              <Sparkles size={24} className="text-[#F27D26] mx-auto mb-1" />
              <p className="text-[8px] font-bold uppercase tracking-widest text-stone-400">Impact Driven</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute -bottom-12 -left-12 bg-[#F27D26] text-white p-10 rounded-3xl shadow-[0_30px_60px_-15px_rgba(242,125,38,0.5)] max-w-[340px]"
          >
            <Quote size={32} className="text-white/20 mb-4" />
            <p className="font-serif italic text-2xl leading-tight mb-6">
              "Education is the most powerful weapon which you can use to change the world."
            </p>
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-white/30" />
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 whitespace-nowrap">Nelson Mandela</p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
