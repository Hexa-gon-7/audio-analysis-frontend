"use client";

import React, { useState } from 'react';
import Sidebar, { PanelId } from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import SentimentLab from '@/components/panels/SentimentLab';
import AgentDialer from '@/components/panels/AgentDialer';
import AgentChat from '@/components/panels/AgentChat';
import { FirebaseProvider, FirebaseClientProvider, initializeFirebase } from '@/firebase';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const { firebaseApp, auth, firestore } = initializeFirebase();

export default function Home() {
  const [activePanel, setActivePanel] = useState<PanelId>('dialer');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
        <div className="flex min-h-screen bg-[#FAF8F4] text-foreground overflow-hidden relative">
          
          {/* Mobile Sidebar Overlay */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          {/* Sidebar */}
          <div className={`
            fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <Sidebar 
              activePanel={activePanel} 
              setActivePanel={(p) => {
                setActivePanel(p);
                setIsSidebarOpen(false);
              }} 
            />
          </div>
          
          <div className="flex-1 flex flex-col min-w-0 h-screen">
            {/* Mobile Header */}
            <header className="lg:hidden h-16 bg-white border-b border-brand-bdr flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-g5 rounded flex items-center justify-center">
                  <span className="text-white text-xs">⚡</span>
                </div>
                <h1 className="font-serif italic text-xl">D360</h1>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)}>
                <Menu size={24} className="text-brand-t1" />
              </Button>
            </header>

            {/* Desktop TopBar */}
            <div className="hidden lg:block">
              {activePanel !== 'dialer' && <TopBar pageTitle={info.title} eyebrow={info.eyebrow} />}
            </div>
            
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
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
