import React from 'react';

export const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-12 md:py-24 px-6 md:px-12 lg:px-24 ${className}`}>
    {children}
  </section>
);
