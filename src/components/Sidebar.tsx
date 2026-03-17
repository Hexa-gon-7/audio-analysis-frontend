"use client";

import React from 'react';
import { Mic, Phone, MessageSquare, Zap, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export type PanelId = 'sentiment' | 'dialer' | 'chat';

interface SidebarProps {
  activePanel: PanelId;
  setActivePanel: (panel: PanelId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePanel, setActivePanel }) => {
  const navItems = [
    { id: 'sentiment' as PanelId, label: 'Sentiment Lab', sub: 'Voice analysis', icon: Mic, badge: 'Live' },
    { id: 'dialer' as PanelId, label: 'Agent Dialer', sub: 'AI calls', icon: Phone, badge: '3' },
    { id: 'chat' as PanelId, label: 'Agent Chat', sub: 'SMS & Messaging', icon: MessageSquare, badge: '12' },
  ];

  return (
    <aside className="w-[256px] h-full bg-white border-r border-brand-bdr flex flex-col shrink-0">
      {/* Top Section */}
      <div className="p-6 pt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-g5 rounded-lg flex items-center justify-center">
              <Zap className="text-white fill-white" size={20} />
            </div>
            <div>
              <h1 className="font-serif italic text-[22px] leading-none text-brand-t1">D360</h1>
              <p className="text-[9px] font-semibold tracking-[0.1em] text-brand-t3 mt-1 text-nowrap">VOICE AGENT</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-brand-g5 text-white shadow-lg shadow-brand-g5/20" 
                  : "hover:bg-brand-g0 text-brand-t2 hover:text-brand-g5"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                isActive ? "bg-white/20" : "bg-[#F0EDE8]"
              )}>
                <Icon size={16} className={cn(isActive ? "text-white" : "text-brand-g5")} />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-[12.5px] font-medium leading-tight truncate">{item.label}</p>
                <p className={cn("text-[10.5px] mt-0.5 truncate", isActive ? "text-white/70" : "text-brand-t3")}>
                  {item.sub}
                </p>
              </div>
              <div className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0",
                isActive ? "bg-white/20 text-white" : "bg-brand-g0 text-brand-g5"
              )}>
                {item.badge}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-brand-bdr">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-brand-g5 rounded-full z-10"></div>
            <div className="absolute w-4 h-4 border border-brand-g5 rounded-full animate-pulse-ring opacity-50"></div>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-g5">
            System online
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
