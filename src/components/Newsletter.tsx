import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, Check } from 'lucide-react';
import { Section } from './Section';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <Section className="bg-[#002147] py-16 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F27D26]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-white/5 border border-white/10 p-12 md:p-20 rounded-[4rem] backdrop-blur-xl"
        >
          <Mail size={48} className="text-[#F27D26] mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-tighter">Stay Connected.</h2>
          <p className="text-blue-100/60 text-lg font-light mb-12 max-w-lg mx-auto leading-relaxed">
            Join our mailing list to receive monthly updates on our projects, impact reports, and upcoming events.
          </p>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-white font-bold"
            >
              <div className="w-10 h-10 bg-[#F27D26] rounded-full flex items-center justify-center">
                <Check size={20} />
              </div>
              Success! You're on the list.
            </motion.div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:ring-4 focus:ring-[#F27D26]/20 focus:border-[#F27D26] transition-all"
              />
              <button 
                disabled={status === 'loading'}
                type="submit"
                className="px-10 py-5 bg-[#F27D26] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-[#ff8c42] transition-all hover:shadow-[0_20px_40px_-10px_rgba(242,125,38,0.4)] flex items-center justify-center gap-2 group"
              >
                {status === 'loading' ? 'joining...' : (
                  <>
                    Join
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
};
