import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NGO_DETAILS } from '../constants';

interface NavbarProps {
  isScrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  scaleX: any;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled, isMenuOpen, setIsMenuOpen, scaleX }) => {
  const navLinks = [
    { name: "Who We Are", href: "#about" },
    { name: "Objectives", href: "#aims" },
    { name: "Academic Orchard", href: "#orchard" },
    { name: "Planning", href: "#roadmap" },
    { name: "Donation", href: "#donate" },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#F27D26] z-[100] origin-left"
        style={{ scaleX }}
      />

      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-stone-100 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <span className="font-serif font-bold text-2xl tracking-tighter text-[#002147] flex items-center gap-2">
              <div className="w-8 h-8 bg-[#F27D26] rounded-full flex items-center justify-center text-white text-xs">OA</div>
              <span className="hidden sm:inline">{NGO_DETAILS.name}</span>
            </span>
          </motion.div>
          
          <div className="hidden lg:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
            {navLinks.map((link, i) => (
              <motion.a 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={link.name} 
                href={link.href} 
                className="hover:text-[#F27D26] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F27D26] transition-all group-hover:w-full" />
              </motion.a>
            ))}
            <motion.a 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              href="#donate" 
              className="px-8 py-3 bg-[#002147] text-white rounded-full hover:bg-[#003366] transition-all hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
              Donate Now
            </motion.a>
          </div>

          <button 
            className="lg:hidden p-3 bg-stone-50 rounded-full text-stone-900 hover:bg-stone-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-white border-b border-stone-100 lg:hidden shadow-2xl overflow-hidden"
            >
              <div className="p-8 flex flex-col gap-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-serif font-bold text-[#002147] hover:text-[#F27D26] transition-colors flex items-center justify-between group"
                  >
                    {link.name}
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
                <a 
                  href="#donate" 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-5 bg-[#002147] text-white text-center rounded-xl font-bold uppercase tracking-widest shadow-lg"
                >
                  Donate Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
