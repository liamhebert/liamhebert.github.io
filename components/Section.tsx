import React from 'react';
import { Icon } from './Icons';

interface SectionProps {
  id: string;
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, icon, children, className = "" }) => {
  return (
    <section id={id} className={`mb-16 scroll-mt-16 md:scroll-mt-24 ${className}`}>
      <div className="flex items-center gap-3 mb-8 group">
        <div className="p-2.5 bg-white shadow-sm border border-gray-100 rounded-xl text-accent group-hover:scale-110 transition-transform duration-300">
            <Icon name={icon} className="w-6 h-6" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-primary relative">
          {title}
          <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent/20 rounded-full"></span>
        </h2>
      </div>
      <div className="pl-2 md:pl-4">
        {children}
      </div>
    </section>
  );
};