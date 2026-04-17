import React from 'react';
import { motion } from 'motion/react';
import { Globe, Copy, Check, Facebook, Twitter, Linkedin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Section } from './Section';
import { NGO_DETAILS } from '../constants';

interface DonateProps {
  copied: string | null;
  copyToClipboard: (text: string, id: string) => void;
  formStatus: 'idle' | 'submitting' | 'success';
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  shareOnSocial: (platform: 'facebook' | 'twitter' | 'linkedin') => void;
}

export const Donate: React.FC<DonateProps> = ({ 
  copied, 
  copyToClipboard, 
  formStatus, 
  handleSubmit, 
  shareOnSocial 
}) => {
  return (
    <Section id="donate" className="bg-[#F8F9FA] relative overflow-hidden py-16 md:py-32">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#F27D26]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">SUPPORT OUR CAUSE</span>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-bold text-[#002147] mb-10 leading-[0.9] tracking-tighter">The Power of <br />Generosity.</h2>
            <p className="text-xl text-stone-500 mb-8 md:mb-16 leading-relaxed font-light max-w-lg">
              Every naira and dollar contributed fuels a child's dream, sustains a family, and builds a legacy of hope. We invite you to be part of our story of impact.
            </p>
            
            <div className="space-y-8">
              {[
                { label: "Naira Account (Local)", details: NGO_DETAILS.nairaAccount, id: 'naira' },
                { label: "USD Account (International)", details: NGO_DETAILS.dollarAccount, id: 'dollar' }
              ].map((acc) => (
                <motion.div 
                  key={acc.id}
                  whileHover={{ scale: 1.03, x: 10 }}
                  className="p-8 md:p-10 bg-white rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-stone-100 relative group overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-all duration-700 group-hover:rotate-12">
                    <Globe size={160} />
                  </div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">{acc.label}</span>
                    <button 
                      onClick={() => copyToClipboard(acc.details.number, acc.id)}
                      className={`p-3 rounded-full transition-all duration-300 ${copied === acc.id ? 'bg-green-50 text-green-600' : 'bg-stone-50 text-stone-400 hover:text-[#F27D26] hover:bg-[#F27D26]/10'}`}
                      title="Copy Account Number"
                    >
                      {copied === acc.id ? <Check size={20} /> : <Copy size={20} />}
                    </button>
                  </div>
                  <p className="text-5xl font-serif font-bold text-[#002147] mb-3 tracking-tighter group-hover:text-[#F27D26] transition-colors">{acc.details.number}</p>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-[0.2em]">{acc.details.bank}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 md:mt-16 pt-8 md:pt-12 border-t border-stone-100">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-8">Spread the word</p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => shareOnSocial('facebook')}
                  className="flex items-center gap-3 px-6 py-3 bg-[#1877F2] text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <Facebook size={16} fill="currentColor" />
                  Facebook
                </button>
                <button 
                  onClick={() => shareOnSocial('twitter')}
                  className="flex items-center gap-3 px-6 py-3 bg-[#000000] text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <Twitter size={16} fill="currentColor" />
                  Twitter
                </button>
                <button 
                  onClick={() => shareOnSocial('linkedin')}
                  className="flex items-center gap-3 px-6 py-3 bg-[#0077B5] text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <Linkedin size={16} fill="currentColor" />
                  LinkedIn
                </button>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-stone-50 relative"
          >
            <h3 className="text-4xl font-serif font-bold text-[#002147] mb-10 tracking-tight">Gift Notification.</h3>
            
            {formStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-24 text-center"
              >
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <Check size={48} />
                </div>
                <h4 className="text-3xl font-bold text-[#002147] mb-4 tracking-tight">Thank You!</h4>
                <p className="text-stone-500 text-lg font-light">Your notification has been received. We appreciate your kindness.</p>
              </motion.div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 ml-1">Full Name</label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      className="w-full px-6 py-5 bg-stone-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-[#F27D26]/10 focus:border-[#F27D26] outline-none transition-all text-lg" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 ml-1">Email Address</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      className="w-full px-6 py-5 bg-stone-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-[#F27D26]/10 focus:border-[#F27D26] outline-none transition-all text-lg" 
                      placeholder="john@example.com" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 ml-1">Comments / Message</label>
                  <textarea 
                    required
                    name="message"
                    rows={5}
                    className="w-full px-6 py-5 bg-stone-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-[#F27D26]/10 focus:border-[#F27D26] outline-none transition-all resize-none text-lg" 
                    placeholder="Tell us about your donation or leave a message of support..."
                  />
                </div>
                <button 
                  disabled={formStatus === 'submitting'}
                  type="submit" 
                  className="w-full py-6 bg-[#002147] text-white rounded-2xl font-bold uppercase tracking-[0.3em] text-xs hover:bg-[#003366] transition-all hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                >
                  {formStatus === 'submitting' ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Submit Notification
                      <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
                <div className="flex items-center justify-center gap-3 text-[10px] text-stone-400 uppercase tracking-[0.2em] font-bold">
                  <ShieldCheck size={14} className="text-green-500" />
                  Secured by verified bank protocols
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
