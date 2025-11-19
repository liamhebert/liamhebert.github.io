import React from 'react';
import { Experience } from '../types';

export const HistoryItem: React.FC<{ item: Experience }> = ({ item }) => {
  return (
    <div className="relative pl-8 pb-12 last:pb-0 border-l-2 border-gray-100 last:border-l-0">
      {/* Timeline Dot */}
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-accent shadow-sm"></div>
      
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
        <h3 className="text-xl font-bold text-gray-900">{item.role}</h3>
        <span className="text-sm font-semibold text-accent bg-blue-50 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit">
          {item.period}
        </span>
      </div>
      
      <div className="text-lg font-medium text-gray-700 mb-3 flex items-center gap-2">
        {item.company}
      </div>
      
      <p className="text-gray-600 leading-relaxed">
        {item.description.split(/(\s+)/).map((part, i) => {
            // Simple highlighting logic based on exact phrase matches or simple keywords could go here, 
            // but for now we rely on the raw description. 
            // To emphasize parts found in 'highlights', we can do a simple includes check if needed.
            // For now, returning plain text for cleanliness unless we implement a complex highlighter.
            return part; 
        })}
      </p>
      
      {item.highlights && item.highlights.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
            {item.highlights.map((tag, idx) => (
                <span key={idx} className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded border border-slate-200">
                    {tag}
                </span>
            ))}
        </div>
      )}
    </div>
  );
};