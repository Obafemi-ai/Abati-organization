import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Globe, ChevronUp, ArrowUpRight } from 'lucide-react';
import { NGO_DETAILS } from '../constants';

export const Footer: React.FC = () => {
  const [activeContact, setActiveContact] = useState<string | null>(null);

  return (
    <footer className="bg-white py-12 md:py-24 px-6 border-t border-stone-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-4 gap-8 md:gap-16 mb-12 md:mb-24">
          <div className="lg:col-span-2">
            <h4 className="font-serif font-bold text-3xl text-[#002147] mb-8 tracking-tighter">{NGO_DETAILS.name}</h4>
            <p className="text-lg text-stone-500 max-w-sm leading-relaxed mb-10 font-light">
              {NGO_DETAILS.address} <br />
              Registration: <span className="font-bold text-[#002147]">{NGO_DETAILS.registration}</span> <br />
              Hotline: <span className="font-bold text-[#002147]">+2347039781656</span>
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex gap-6">
                {[
                  { Icon: Globe, text: "obafemiabatifoundation.org.ng" },
                  { Icon: Mail, text: "obafemiabatifoundation@gmail.com" },
                  { Icon: Phone, text: "+2347039781656" }
                ].map((item, i) => (
                  <button 
                    key={i} 
                    onMouseEnter={() => setActiveContact(item.text)}
                    onMouseLeave={() => setActiveContact(null)}
                    onClick={() => setActiveContact(activeContact === item.text ? null : item.text)}
                    className="w-14 h-14 rounded-2xl border border-stone-100 flex items-center justify-center text-stone-400 hover:text-[#F27D26] hover:border-[#F27D26] hover:bg-[#F27D26]/5 transition-all shadow-sm hover:shadow-md"
                  >
                    <item.Icon size={22} />
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {activeContact && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[#F27D26] font-bold text-sm tracking-wider"
                  >
                    {activeContact}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-10">FOUNDATION</h5>
            <ul className="space-y-6 text-base text-stone-500 font-light">
              {[
                { name: 'Objectives', href: '#aims' },
                { name: 'Planning', href: '#roadmap' },
                { name: 'Gift Notification', href: '#donate' },
                { name: 'Donations', href: '#donate' }
              ].map((item) => (
                <li key={item.name}><a href={item.href} className="hover:text-[#F27D26] transition-colors flex items-center gap-3 group">
                  {item.name}
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-10">CONNECT</h5>
            <ul className="space-y-6 text-base text-stone-500 font-light">
              <li><a href="#" className="hover:text-[#F27D26] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#F27D26] transition-colors">FAQs</a></li>
              <li className="pt-6">
                <p className="italic font-serif text-[#F27D26] text-2xl leading-tight">"One for all, <br />all for one"</p>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-stone-50 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-[10px] text-stone-400 uppercase tracking-[0.3em] font-bold">
            © {new Date().getFullYear()} {NGO_DETAILS.name}. All rights reserved.
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 hover:text-[#F27D26] transition-colors"
          >
            BACK TO TOP
            <div className="w-10 h-10 rounded-full border border-stone-100 flex items-center justify-center group-hover:border-[#F27D26] group-hover:bg-[#F27D26]/5 transition-all">
              <ChevronUp size={18} className="group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
