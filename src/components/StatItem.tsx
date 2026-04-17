import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
  delay?: number;
}

export const StatItem: React.FC<StatItemProps> = ({ value, label, suffix = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest as number));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, value, { duration: 2, delay, ease: "easeOut" });
      return animation.stop;
    }
  }, [isInView, value, delay, count]);

  useEffect(() => {
    return rounded.on("change", (v) => setDisplayValue(v));
  }, [rounded]);
  
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="text-center md:text-left"
    >
      <p className="text-5xl md:text-7xl font-serif font-bold text-[#F27D26] mb-2 tracking-tighter">
        {displayValue.toLocaleString()}{suffix}
      </p>
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">{label}</p>
    </motion.div>
  );
};
