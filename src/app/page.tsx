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
        return <SentimentLab key="sentiment" />;
      case 'dialer':
        return <AgentDialer key="dialer" />;
      case 'transcribe':
        return <TranscribePro key="transcribe" />;
      default:
        return <SentimentLab key="sentiment" />;
    }
  };

  const getPageInfo = () => {
    switch (activePanel) {
      case 'sentiment': return { title: 'Sentiment Lab', eyebrow: 'Voice Analysis' };
      case 'dialer': return { title: 'Agent Dialer', eyebrow: 'AI Calls' };
      case 'transcribe': return { title: 'Transcribe Pro', eyebrow: 'Call Transcripts' };
      default: return { title: 'Sentiment Lab', eyebrow: 'Voice Analysis' };
    }
  };

  const info = getPageInfo();

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-hidden">
      <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar pageTitle={info.title} eyebrow={info.eyebrow} />
        
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-5xl mx-auto panel-transition">
            {renderPanel()}
          </div>
        </main>
      </div>
    </div>
  );
}
