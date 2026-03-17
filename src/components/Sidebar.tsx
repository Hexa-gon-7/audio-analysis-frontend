"use client";

import React from 'react';
import { Mic, Phone, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PanelId = 'sentiment' | 'dialer' | 'transcribe';

interface SidebarProps {
  activePanel: PanelId;
  setActivePanel: (panel: PanelId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePanel, setActivePanel }) => {
  const navItems = [
    { id: 'sentiment' as PanelId, label: 'Sentiment Lab', icon: Mic },
    { id: 'dialer' as PanelId, label: 'Agent Dialer', icon: Phone },
    { id: 'transcribe' as PanelId, label: 'Transcribe Pro', icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[280px] bg-white border-l-4 border-primary shadow-sm z-50 flex flex-col">
      <div className="p-8 pb-12">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-headline text-primary tracking-tight">D360</h1>
          <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Voice Agent</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:bg-secondary hover:text-primary"
              )}
            >
              <Icon size={20} className={cn(isActive ? "text-white" : "text-primary group-hover:text-primary")} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-8 border-t border-border">
        <div className="bg-secondary/50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xs">JD</div>
          <div>
            <p className="text-xs font-bold text-primary">John Doe</p>
            <p className="text-[10px] text-muted-foreground">Admin Portal</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
