import React from 'react';
import { Education } from '../types';

export const EducationItem: React.FC<{ item: Education }> = ({ item }) => {
  return (
    <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
        <div>
            <h3 className="text-lg font-bold text-primary">{item.degree}</h3>
            <div className="text-accent font-medium">{item.institution}</div>
        </div>
        <div className="flex flex-col items-start md:items-end mt-2 md:mt-0">
             <span className="text-sm text-gray-500 font-medium bg-gray-50 px-2 py-1 rounded mb-1">{item.period}</span>
             {item.gpa && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">GPA: {item.gpa}</span>}
        </div>
      </div>
      
      <ul className="space-y-2">
        {item.details.map((detail, idx) => (
            <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0"></span>
                <span className="leading-relaxed">{detail}</span>
            </li>
        ))}
      </ul>
    </div>
  );
};