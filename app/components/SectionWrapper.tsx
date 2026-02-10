import React from 'react';

interface SectionWrapperProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <div
      className={`rounded-xl border border-slate-700/70 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.18),_transparent_55%),_rgba(15,23,42,0.98)] shadow-[0_22px_70px_rgba(15,23,42,0.85)] p-6 backdrop-blur-sm ${className}`}
    >
      <h2 className="text-lg font-semibold text-slate-100 mb-4 pb-2 border-b border-slate-800/80">
        {title}
      </h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};

export default SectionWrapper;