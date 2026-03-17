"use client";

import React from 'react';
import { Upload, FileText, Clock, FileType } from 'lucide-react';
import { cn } from '@/lib/utils';

const TranscribePro: React.FC = () => {
  const recentTranscripts = [
    { title: 'Support call — Ravi K.', date: 'Today 2:14 PM', words: '847 words' },
    { title: 'Onboarding — Priya S.', date: 'Yesterday 11:00 AM', words: '1,240 words' },
    { title: 'Sales demo — Arjun M.', date: 'Mar 15, 3:45 PM', words: '2,103 words' },
  ];

  return (
    <div className="space-y-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-t3">Transcription</p>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left: Upload Recording */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px]">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">Upload recording</h3>
          
          <div className="border-2 border-dashed border-brand-bdr2 rounded-[14px] p-10 flex flex-col items-center justify-center text-center transition-all hover:border-brand-g3 hover:bg-brand-g0 cursor-pointer group">
            <div className="w-12 h-12 bg-white shadow-sm border border-brand-bdr rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Upload className="text-brand-g3" size={20} />
            </div>
            <h4 className="text-[14px] font-semibold text-brand-t1">Drop your file here</h4>
            <p className="text-[12px] text-brand-t3 mt-1">or click to browse</p>
          </div>
        </div>

        {/* Right: Recent Transcripts */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px]">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">Recent transcripts</h3>
          
          <div className="space-y-2">
            {recentTranscripts.map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-brand-g0 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 bg-brand-g0/50 rounded-lg flex items-center justify-center shrink-0 border border-brand-g1/30">
                  <FileType className="text-brand-g5" size={18} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-brand-t1 truncate">{item.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1 text-[11px] text-brand-t3">
                      <Clock size={10} />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-brand-g5 font-medium">
                      <FileText size={10} />
                      {item.words}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranscribePro;
