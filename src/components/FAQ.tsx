import React from 'react';
import { motion } from 'motion/react';
import { Section } from './Section';
import { AccordionItem } from './AccordionItem';
import { NGO_DETAILS } from '../constants';

export const FAQ: React.FC = () => {
  return (
    <Section className="bg-white py-16 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 md:mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#F27D26]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">QUESTIONS</span>
            <span className="w-8 h-px bg-[#F27D26]" />
          </motion.div>
          <h2 className="text-6xl font-serif font-bold text-[#002147] tracking-tighter">Common Enquiries.</h2>
        </div>
        <div className="space-y-4">
          {NGO_DETAILS.faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <AccordionItem question={faq.q} answer={faq.a} />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
