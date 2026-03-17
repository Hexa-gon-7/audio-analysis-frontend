"use client";

import React, { useState } from 'react';
import Sidebar, { PanelId } from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import SentimentLab from '@/components/panels/SentimentLab';
import AgentDialer from '@/components/panels/AgentDialer';
import TranscribePro from '@/components/panels/TranscribePro';

export default function Home() {
  const [activePanel, setActivePanel] = useState<PanelId>('sentiment');

  const renderPanel = () => {
    switch (activePanel) {
      case 'sentiment':
        return <SentimentLab />;
      case 'dialer':
        return <AgentDialer />;
      case 'transcribe':
        return <TranscribePro />;
      default:
        return <SentimentLab />;
    }
  };

  const getSectionName = () => {
    switch (activePanel) {
      case 'sentiment': return 'Sentiment Lab';
      case 'dialer': return 'Agent Dialer';
      case 'transcribe': return 'Transcribe Pro';
      default: return 'Sentiment Lab';
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
      
      <main className="flex-1 ml-[280px] min-h-screen relative">
        <div className="absolute top-0 left-0 right-0 h-80 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none z-0"></div>
        
        <div className="relative z-10">
          <TopBar sectionName={getSectionName()} />
          
          <div className="px-8 pb-12 max-w-6xl mx-auto">
            {renderPanel()}
          </div>
        </div>

        <footer className="mt-auto px-8 py-8 border-t border-border/50 text-center">
          <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em]">
            &copy; 2024 D360 GLOBAL TECHNOLOGY • SECURE VOICE OPERATIONS
          </p>
        </footer>
      </main>
    </div>
  );
}
