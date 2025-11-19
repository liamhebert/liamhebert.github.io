import React from 'react';
import { RESUME_DATA } from '../constants';
import { Icon } from './Icons';
import { Download } from 'lucide-react';

export const Sidebar: React.FC = () => {
  // Get initials for the avatar
  const initials = RESUME_DATA.basics.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <aside className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-gray-200 md:h-screen md:sticky md:top-0 flex flex-col p-6 md:p-8 lg:p-10 shadow-md md:shadow-none z-20">
      <div className="flex-1 flex flex-col h-full">
        {/* Avatar & Header */}
        <div className="mb-8 text-center md:text-left">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-lg shadow-slate-200">
                <span className="text-3xl font-bold tracking-widest">{initials}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2 leading-tight">
            {RESUME_DATA.basics.name.split(' ')[0]}
            <br />
            <span className="text-accent">{RESUME_DATA.basics.name.split(' ')[1]}</span>
            </h1>
            <p className="text-secondary text-base md:text-lg font-medium leading-relaxed opacity-90">
            {RESUME_DATA.basics.tagline}
            </p>
        </div>

        {/* Navigation */}
        <nav className="hidden md:block mb-auto">
            <ul className="space-y-1">
                {['History', 'Education', 'Skills', 'Publications', 'Achievements'].map((item) => (
                    <li key={item}>
                        <a 
                            href={`#${item.toLowerCase()}`} 
                            className="block py-2 text-gray-500 hover:text-accent hover:translate-x-1 transition-all duration-200 font-medium text-sm uppercase tracking-wide"
                        >
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>

        {/* Contact Info */}
        <div className="mt-8 space-y-3 md:mt-0">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">Contact</h3>
            {RESUME_DATA.socials.map((link) => (
            <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-secondary hover:text-accent transition-colors group p-2 rounded-lg hover:bg-slate-50 -ml-2"
            >
                <div className="p-1.5 bg-slate-100 rounded-md text-gray-600 group-hover:bg-blue-100 group-hover:text-accent transition-colors">
                    <Icon name={link.icon} className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium truncate">{link.text}</span>
            </a>
            ))}
            
            {/* Download CV Button - Placeholder for functionality */}
            <div className="pt-6 mt-6 border-t border-gray-100">
                <a 
                    href="#" 
                    className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3 px-4 rounded-xl font-semibold text-sm hover:bg-secondary transition-all shadow-lg shadow-slate-200 active:scale-95"
                    onClick={(e) => {
                        e.preventDefault();
                        alert("In a real deployment, this would download the PDF file (e.g., /resume.pdf) that you would place in the 'public' folder.");
                    }}
                >
                    <Download className="w-4 h-4" />
                    Download CV
                </a>
            </div>
        </div>
      </div>
    </aside>
  );
};