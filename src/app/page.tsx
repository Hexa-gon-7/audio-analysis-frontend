"use client";

import React, { useState } from 'react';
import Sidebar, { PanelId } from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import SentimentLab from '@/components/panels/SentimentLab';
import AgentDialer from '@/components/panels/AgentDialer';
import AgentChat from '@/components/panels/AgentChat';
import { FirebaseProvider, FirebaseClientProvider, initializeFirebase } from '@/firebase';

const { firebaseApp, auth, firestore } = initializeFirebase();

export default function Home() {
  const [activePanel, setActivePanel] = useState<PanelId>('dialer');

  const renderPanel = () => {
    switch (activePanel) {
      case 'sentiment':
        return <SentimentLab key="sentiment" />;
      case 'dialer':
        return <AgentDialer key="dialer" />;
      case 'chat':
        return <AgentChat key="chat" />;
      default:
        return <AgentDialer key="dialer" />;
    }
  };

  const getPageInfo = () => {
    switch (activePanel) {
      case 'sentiment': return { title: 'Sentiment Lab', eyebrow: 'Voice Analysis' };
      case 'dialer': return { title: 'Agent Dialer', eyebrow: 'AI Calls' };
      case 'chat': return { title: 'Agent Chat', eyebrow: 'Messaging Hub' };
      default: return { title: 'Agent Dialer', eyebrow: 'AI Calls' };
    }
  };

  const info = getPageInfo();

  return (
    <FirebaseProvider firebaseApp={firebaseApp} auth={auth} firestore={firestore}>
      <FirebaseClientProvider firebaseApp={firebaseApp} auth={auth} firestore={firestore}>
        <div className="flex min-h-screen bg-[#FAF8F4] text-foreground overflow-hidden">
          <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
          
          <div className="flex-1 flex flex-col min-w-0">
            {/* TopBar is still useful for other panels, but for dialer we might want to hide it to match the full-page reference exactly */}
            {activePanel !== 'dialer' && <TopBar pageTitle={info.title} eyebrow={info.eyebrow} />}
            
            <main className="flex-1 overflow-y-auto p-8 relative">
              <div className="max-w-7xl mx-auto panel-transition">
                {renderPanel()}
              </div>
            </main>
          </div>
        </div>
      </FirebaseClientProvider>
    </FirebaseProvider>
  );
}