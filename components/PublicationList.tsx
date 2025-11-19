import React from 'react';
import { Publication } from '../types';

export const PublicationList: React.FC<{ items: Publication[], type: string }> = ({ items, type }) => {
    if (items.length === 0) return null;

    return (
        <div className="mb-8 last:mb-0">
            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">{type}</h3>
            <div className="space-y-6">
                {items.map((pub) => (
                    <div key={pub.id} className="flex gap-4 group">
                        <div className="hidden sm:flex flex-shrink-0 w-8 h-8 bg-white border border-gray-200 rounded-full items-center justify-center text-xs font-bold text-gray-400 group-hover:border-accent group-hover:text-accent transition-colors">
                            {pub.id}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 leading-snug mb-1">
                                {pub.title}
                            </h4>
                            <p className="text-sm text-gray-600 mb-1 italic">
                                {pub.authors.replace("L. Hebert", "").split(',').map((a, i) => {
                                    // A rough attempt to bold L. Hebert if we wanted, but the string replace removes it to re-insert
                                    return a.trim();
                                }).join(', ')}
                                {/* Re-inserting self with bold styling */}
                                <span className="font-bold text-primary not-italic">, L. Hebert</span>, et al.
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                                <span className="bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">{pub.venue}</span>
                                <span className="text-accent font-bold">{pub.year}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};