"use client";

import React from 'react';
import { Phone, User, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const AgentDialer: React.FC = () => {
  const recentCalls = [
    { initials: 'RK', name: 'Ravi Kumar', phone: '+91 98001 23456', duration: '4m 32s', status: 'Completed' },
    { initials: 'PS', name: 'Priya Sharma', phone: '+91 97654 32109', duration: '0m 12s', status: 'Failed' },
    { initials: 'AM', name: 'Arjun Mehta', phone: '+91 99887 65432', duration: '7m 08s', status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-t3">Outbound calling</p>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left: New Call */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px] flex flex-col">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">New call</h3>
          
          <div className="space-y-4 flex-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-t3 ml-1">Contact Name</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-t3" />
                <Input 
                  placeholder="Enter name" 
                  className="bg-background/50 border-brand-bdr focus:border-brand-g3 focus:ring-0 rounded-xl h-11 pl-9 text-sm"
                />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-t3 ml-1">Phone Number</label>
              <div className="relative">
                <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-t3" />
                <Input 
                  placeholder="+1 (000) 000-0000" 
                  className="bg-background/50 border-brand-bdr focus:border-brand-g3 focus:ring-0 rounded-xl h-11 pl-9 text-sm"
                />
              </div>
            </div>
          </div>

          <Button className="w-full mt-8 h-12 bg-brand-g5 hover:bg-brand-g7 text-white font-semibold rounded-[12px] flex items-center justify-center gap-2 shadow-sm transition-all">
            <Phone size={18} />
            Start call
          </Button>
        </div>

        {/* Right: Recent Calls */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px]">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">Recent calls</h3>
          
          <div className="space-y-2">
            {recentCalls.map((call, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-brand-g1 hover:bg-brand-g0 transition-all cursor-pointer group"
              >
                <div className="w-[34px] h-[34px] bg-brand-g0 border border-brand-g1 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-bold text-brand-g5 uppercase">{call.initials}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold text-brand-t1 truncate">{call.name}</p>
                  <p className="text-[11px] text-brand-t3 truncate">{call.phone}</p>
                </div>
                
                <div className="text-right shrink-0">
                  <p className="text-[11px] font-medium text-brand-t2 mb-1">{call.duration}</p>
                  <div className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold",
                    call.status === 'Completed' ? "bg-brand-g0 text-brand-g7" : "bg-red-50 text-red-600"
                  )}>
                    {call.status === 'Completed' ? <CheckCircle2 size={8} /> : <XCircle size={8} />}
                    {call.status}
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

export default AgentDialer;
