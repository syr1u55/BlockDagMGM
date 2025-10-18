
import React from 'react';

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  fullSpan?: boolean;
  className?: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, children, fullSpan = false, className = '' }) => {
  const spanClass = fullSpan ? 'md:col-span-2 lg:col-span-3' : '';
  
  return (
    <div className={`bg-slate-800/50 border border-slate-700/50 p-6 rounded-xl shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-300 ${spanClass} ${className}`}>
      <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">{title}</h2>
      <div className="text-slate-400 text-sm md:text-base">
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
