import React from 'react';

interface TopBarProps {
  pageTitle: string;
  eyebrow: string;
}

const TopBar: React.FC<TopBarProps> = ({ pageTitle, eyebrow }) => {
  return (
    <header className="h-[72px] flex items-center justify-between px-7 bg-white border-b border-brand-bdr shrink-0">
      <div className="flex flex-col">
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-t3">
          {eyebrow}
        </span>
        <h2 className="font-serif italic text-2xl text-brand-t1 mt-0.5">
          {pageTitle}
        </h2>
      </div>
      
      <div>
        <div className="px-3 py-1.5 rounded-full border border-brand-bdr text-[11px] font-medium text-brand-t2">
          D360 API v2.1
        </div>
      </div>
    </header>
  );
};

export default TopBar;
