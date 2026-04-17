import React, { useState, useEffect } from 'react';
import { useScroll, useSpring, useTransform } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatItem } from './components/StatItem';
import { About } from './components/About';
import { Pillars } from './components/Pillars';
import { Orchard } from './components/Orchard';
import { Roadmap } from './components/Roadmap';
import { Stories } from './components/Stories';
import { Donate } from './components/Donate';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Newsletter } from './components/Newsletter';
import { Section } from './components/Section';
import { NGO_DETAILS } from './constants';

export default function App() {
  const [copied, setCopied] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formspree.io/f/xzdjodry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setFormStatus('success');
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('idle');
      alert('There was an error submitting the form. Please try again.');
    }
  };

  const shareOnSocial = (platform: 'facebook' | 'twitter' | 'linkedin') => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Support the Obafemi Abati Foundation - ${NGO_DETAILS.motto}`);
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-[#F27D26]/20 selection:text-[#F27D26] overflow-x-hidden">
      <Navbar 
        isScrolled={isScrolled} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        scaleX={scaleX} 
      />

      <main>
        <Hero heroY={heroY} heroOpacity={heroOpacity} />

        {/* Impact Statistics Section */}
        <Section className="bg-white py-16 border-y border-stone-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16">
              {NGO_DETAILS.impactStats.map((stat, index) => (
                <StatItem 
                  key={index} 
                  value={stat.value} 
                  label={stat.label} 
                  suffix={stat.suffix} 
                  delay={index * 0.1} 
                />
              ))}
            </div>
          </div>
        </Section>

        <About />
        <Pillars />
        <Gallery />
        <Orchard />
        <Roadmap />
        <Stories />
        <Donate 
          copied={copied}
          copyToClipboard={copyToClipboard}
          formStatus={formStatus}
          handleSubmit={handleSubmit}
          shareOnSocial={shareOnSocial}
        />
        <Newsletter />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
