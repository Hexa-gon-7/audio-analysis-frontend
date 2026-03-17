"use client";

import React, { useMemo, useRef, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { 
  Loader2, 
  Phone, 
  Clock, 
  Activity, 
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function LiveCallPage() {
  const { callId } = useParams();
  const router = useRouter();
  const db = useFirestore();
  const timelineEndRef = useRef<HTMLDivElement>(null);
  const [elapsed, setElapsed] = useState(0);

  const callRef = useMemo(() => {
    if (!db || !callId) return null;
    return doc(db, 'calls', callId as string);
  }, [db, callId]);

  const { data: call, loading, error } = useDoc(callRef);

  // Timer logic for call duration
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (call?.status === 'active' || call?.status === 'navigating' || call?.status === 'answering') {
      interval = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    } else if (call?.duration) {
      setElapsed(call.duration);
    }
    return () => clearInterval(interval);
  }, [call?.status, call?.duration]);

  useEffect(() => {
    timelineEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [call?.events, call?.transcript]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Merge events and transcript for the unified "Live Activity" timeline
  const timeline = useMemo(() => {
    if (!call) return [];
    const events = (call.events || []).map(e => ({
      ...e,
      isEvent: true,
      timestamp: e.timestamp
    }));
    const transcript = (call.transcript || []).map(t => ({
      type: 'TRANSCRIPT',
      message: t.text,
      timestamp: t.timestamp,
      sender: t.sender,
      isEvent: false
    }));
    return [...events, ...transcript].sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  }, [call]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-brand-cream">
        <Loader2 className="animate-spin text-brand-g5" size={48} />
      </div>
    );
  }

  if (error || !call) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-brand-cream gap-4 text-center p-4">
        <AlertCircle className="text-destructive" size={48} />
        <h2 className="text-2xl font-serif italic text-brand-t1">Call Session Expired</h2>
        <p className="text-brand-t3 max-w-md">The requested call session could not be found or has been terminated.</p>
        <Button onClick={() => router.push('/')} variant="outline" className="rounded-full border-brand-g5 text-brand-g5">
          Return to Console
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#FDFCFB]">
      {/* Header Banner */}
      <header className="h-[64px] bg-brand-g7 px-8 flex items-center justify-between shadow-md z-10">
        <h1 className="text-white font-serif text-2xl">IVR Concierge</h1>
        <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
          <div className="w-2 h-2 bg-brand-g3 rounded-full animate-pulse shadow-[0_0_8px_rgba(58,158,120,0.8)]" />
          <span className="text-white text-[12px] font-medium uppercase tracking-wider">Connected</span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Call Configuration */}
        <aside className="w-[320px] border-r border-brand-bdr bg-brand-cream p-6 flex flex-col gap-6 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-brand-bdr p-5 shadow-sm space-y-5">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.12em]">Call Configuration</h4>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-brand-t3">Organization</label>
                <div className="bg-brand-g0/50 border border-brand-bdr p-3 rounded-xl text-[13px] text-brand-t1 font-medium">
                  Horizon NJ Health (Member Line)
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-brand-t3">Customer Care Number</label>
                <div className="bg-brand-g0/50 border border-brand-bdr p-3 rounded-xl flex items-center gap-2">
                  <Phone size={14} className="text-brand-g5 fill-brand-g5/20" />
                  <span className="text-[13px] text-brand-t1 font-medium">{call.phone_number}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-brand-t3">Rep Number (your phone)</label>
                <div className="bg-brand-g0/50 border border-brand-bdr p-3 rounded-xl flex items-center gap-2">
                  <Phone size={14} className="text-brand-g5 fill-brand-g5/20" />
                  <span className="text-[13px] text-brand-t1 font-medium">+125671765411123124</span>
                </div>
              </div>

              <Button className="w-full bg-brand-g3 hover:bg-brand-g5 text-white rounded-xl h-11 text-sm font-semibold shadow-sm">
                Call Active
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-brand-bdr p-5 shadow-sm space-y-6 flex-1">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.12em]">Active Call</h4>
              <span className="bg-brand-g0 text-brand-g5 text-[10px] font-bold px-2.5 py-1 rounded-full border border-brand-g1/50">
                HOLDING
              </span>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-t3 uppercase font-bold tracking-wider">Call SID</span>
                <span className="text-brand-t1 font-mono truncate max-w-[140px]">{call.id}</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-t3 uppercase font-bold tracking-wider">Organization</span>
                <span className="text-brand-g5 font-bold bg-brand-g0 px-2 py-0.5 rounded">Horizon NJ Health</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-t3 uppercase font-bold tracking-wider">State</span>
                <span className="text-brand-g5 font-bold bg-brand-g1/30 px-2 py-0.5 rounded border border-brand-g1">
                  {call.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mt-auto pt-8 flex flex-col items-end">
              <span className="text-brand-t3 text-[10px] font-bold uppercase tracking-widest mb-1">Duration</span>
              <span className="text-4xl font-serif italic text-brand-g5">
                {formatDuration(elapsed)}
              </span>
            </div>
          </div>
        </aside>

        {/* Main Content: Live Activity Timeline */}
        <main className="flex-1 overflow-y-auto p-10 bg-white">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-serif italic text-brand-g3">Live Activity</h2>
              <div className="bg-brand-t3/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-brand-t3 rounded-full" />
                <span className="text-[11px] font-bold text-brand-t3 uppercase tracking-wider">
                  {timeline.length} events
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {timeline.length === 0 && (
                <div className="h-[400px] flex flex-col items-center justify-center text-brand-t3 gap-4 opacity-50">
                  <Activity size={48} className="animate-pulse" />
                  <p className="font-serif italic text-lg">Initializing voice bridge...</p>
                </div>
              )}

              {timeline.map((item, idx) => {
                const isTranscript = item.type === 'TRANSCRIPT';
                const isInitiated = item.type === 'initiated';
                const isDecision = item.type === 'decision';
                const isNavigation = item.type === 'navigating' || item.type === 'answering';

                return (
                  <div 
                    key={idx}
                    className={cn(
                      "flex gap-6 p-5 rounded-2xl border bg-white shadow-sm transition-all animate-in fade-in slide-in-from-bottom-2 duration-300",
                      isTranscript ? "border-l-[6px] border-l-blue-400" : 
                      isInitiated ? "border-l-[6px] border-l-brand-g3" :
                      isDecision ? "border-l-[6px] border-l-slate-400" :
                      "border-l-[6px] border-l-amber-400"
                    )}
                  >
                    <div className="w-20 pt-1">
                      <span className="text-[13px] font-medium text-brand-t2">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                          isTranscript ? "bg-blue-50 text-blue-600 border border-blue-100" :
                          isInitiated ? "bg-brand-g0 text-brand-g5 border border-brand-g1" :
                          isDecision ? "bg-slate-50 text-slate-600 border border-slate-200" :
                          "bg-amber-50 text-amber-600 border border-amber-100"
                        )}>
                          {item.type.replace('_', ' ')}
                        </span>
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          isTranscript ? "bg-blue-400" :
                          isInitiated ? "bg-brand-g3" :
                          isDecision ? "bg-slate-400" :
                          "bg-amber-400"
                        )} />
                      </div>

                      <div className="pt-1">
                        {isTranscript ? (
                          <div className="pl-4 border-l-2 border-blue-100 italic text-[14px] text-brand-t1 leading-relaxed py-1">
                            {item.message}
                          </div>
                        ) : isDecision ? (
                          <p className="text-[14px] text-brand-t1">
                            <span className="font-bold">WAIT</span> — {item.message}
                          </p>
                        ) : (
                          <p className="text-[14px] text-brand-t1 font-medium">
                            {item.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={timelineEndRef} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
