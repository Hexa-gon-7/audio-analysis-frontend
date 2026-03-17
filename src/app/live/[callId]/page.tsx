"use client";

import React, { useMemo, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import { 
  Loader2, 
  ArrowLeft, 
  PhoneCall, 
  User, 
  Clock, 
  Activity, 
  CheckCircle,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function LiveCallPage() {
  const { callId } = useParams();
  const router = useRouter();
  const db = useFirestore();
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  const callRef = useMemo(() => {
    if (!db || !callId) return null;
    return doc(db, 'calls', callId as string);
  }, [db, callId]);

  const { data: call, loading, error } = useDoc(callRef);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [call?.transcript]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-cream">
        <Loader2 className="animate-spin text-brand-g5" size={48} />
      </div>
    );
  }

  if (error || !call) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-cream gap-4">
        <AlertCircle className="text-red-500" size={48} />
        <p className="text-brand-t1 font-serif italic text-xl">Call not found or error occurred.</p>
        <Button onClick={() => router.push('/')} variant="outline">Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-hidden">
      <Sidebar activePanel="dialer" setActivePanel={() => router.push('/')} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar pageTitle={`Live Session: ${call.lead_name}`} eyebrow="Call Activity" />
        
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-6xl mx-auto space-y-6">
            <button 
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-brand-t3 hover:text-brand-g5 transition-colors mb-2 group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Back to Dialer</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Call Info & Status */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white border border-brand-bdr rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-brand-g0 rounded-xl flex items-center justify-center text-brand-g5">
                      <PhoneCall size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif italic text-xl text-brand-t1 uppercase">{call.status}</h3>
                      <p className="text-[11px] text-brand-t3 uppercase font-bold tracking-widest">Current Status</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-brand-bdr/40">
                      <div className="flex items-center gap-2 text-brand-t3">
                        <User size={14} />
                        <span className="text-[11px] font-bold">LEAD</span>
                      </div>
                      <span className="text-[13px] font-medium text-brand-t1">{call.lead_name}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-brand-bdr/40">
                      <div className="flex items-center gap-2 text-brand-t3">
                        <Clock size={14} />
                        <span className="text-[11px] font-bold">DURATION</span>
                      </div>
                      <span className="text-[13px] font-medium text-brand-t1">{call.duration}s</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-brand-bdr/40">
                      <div className="flex items-center gap-2 text-brand-t3">
                        <Activity size={14} />
                        <span className="text-[11px] font-bold">TYPE</span>
                      </div>
                      <span className="text-[13px] font-medium text-brand-t1">AI Inbound</span>
                    </div>
                  </div>
                </div>

                {/* Event Log */}
                <div className="bg-white border border-brand-bdr rounded-2xl p-6 shadow-sm h-[400px] flex flex-col">
                  <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest mb-4">Event Timeline</h4>
                  <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {call.events?.map((event: any, i: number) => (
                      <div key={i} className="flex gap-3 relative pb-2">
                        <div className="mt-1">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            event.type === 'completed' ? "bg-brand-g5" : "bg-brand-g3"
                          )} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[12px] font-medium text-brand-t1 leading-tight">{event.message}</p>
                          <span className="text-[9px] text-brand-t3">
                            {new Date(event.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Real-time Transcript */}
              <div className="lg:col-span-2">
                <div className="bg-white border border-brand-bdr rounded-2xl flex flex-col h-[700px] shadow-sm overflow-hidden">
                  <div className="p-5 border-b border-brand-bdr bg-brand-g0/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-g5/10 text-brand-g5">
                        <MessageCircle size={18} />
                      </div>
                      <h3 className="font-serif italic text-lg text-brand-t1">Live Transcript</h3>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-brand-g0 rounded-full border border-brand-g1/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-g5 animate-pulse" />
                      <span className="text-[10px] font-bold text-brand-g5">SYNCED</span>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-background/20">
                    {!call.transcript?.length && (
                      <div className="h-full flex flex-col items-center justify-center opacity-30 gap-3">
                        <Loader2 className="animate-spin text-brand-g3" size={32} />
                        <p className="text-[13px] font-serif italic">Waiting for voice session to begin...</p>
                      </div>
                    )}
                    {call.transcript?.map((line: any, i: number) => (
                      <div key={i} className={cn(
                        "flex gap-4 animate-in fade-in slide-in-from-bottom-1 duration-300",
                        line.sender === 'agent' ? "flex-row" : "flex-row-reverse"
                      )}>
                        <div className={cn(
                          "w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold",
                          line.sender === 'agent' ? "bg-brand-g5 text-white" : "bg-white border border-brand-bdr text-brand-t1"
                        )}>
                          {line.sender === 'agent' ? 'AI' : 'LD'}
                        </div>
                        <div className={cn(
                          "p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm max-w-[80%]",
                          line.sender === 'agent' 
                            ? "bg-brand-g5 text-white rounded-tl-none" 
                            : "bg-white text-brand-t1 border border-brand-bdr rounded-tr-none"
                        )}>
                          {line.text}
                          <div className={cn(
                            "mt-1.5 text-[9px] opacity-60",
                            line.sender === 'agent' ? "text-right" : "text-left"
                          )}>
                             {new Date(line.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={transcriptEndRef} />
                  </div>

                  <div className="p-5 border-t border-brand-bdr bg-brand-g0/20 text-center">
                    <p className="text-[11px] text-brand-t3 font-medium flex items-center justify-center gap-2">
                      <Activity size={12} />
                      AI reasoning about lead sentiment in background...
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
