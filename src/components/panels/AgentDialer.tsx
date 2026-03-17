"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Phone, 
  Loader2, 
  CheckCircle2, 
  ClipboardList, 
  Home, 
  BarChart3,
  Activity,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CallService } from '@/services/call.service';

const AgentDialer: React.FC = () => {
  // --- View States ---
  const [isLiveView, setIsLiveView] = useState(false);
  const [isInitiating, setIsInitiating] = useState(false);
  
  // --- Form States ---
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // --- Live Session States ---
  const [elapsed, setElapsed] = useState(0);
  const [activeCallId, setActiveCallId] = useState<string | null>(null);

  // --- Call Simulation ---
  const handleInitiateCall = async () => {
    if (!name || !phone) return;
    setIsInitiating(true);
    
    try {
      const result: any = await CallService.initiateCall({ name, phone });
      if (result.success) {
        setActiveCallId(result.callId);
        setIsLiveView(true);
      }
    } catch (error) {
      console.error("Failed to initiate call:", error);
    } finally {
      setIsInitiating(false);
    }
  };

  // Timer logic for Live View
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLiveView) {
      interval = setInterval(() => setElapsed(prev => prev + 1), 1000);
    } else {
      setElapsed(0);
    }
    return () => clearInterval(interval);
  }, [isLiveView]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timeline = CallService.getMockEvents();

  const properties = [
    { type: 'SINGLE FAMILY', location: 'Newark, New Jersey', price: '$450,000', specs: '3 bed • 2 bath • 2200 sqft', features: ['3 Bedrooms', '2 Bathrooms', 'Large Backyard'], badgeColor: 'bg-[#1C2B24]' },
    { type: 'CONDO', location: 'New York City, New York', price: '$325,000', specs: '2 bed • 1 bath • 1100 sqft', features: ['2 Bedrooms', '1 Bathroom', 'Pool Access'], badgeColor: 'bg-[#03624A]' },
    { type: 'TOWNHOUSE', location: 'Philadelphia, Pennsylvania', price: '$380,000', specs: '3 bed • 2.5 bath • 1800 sqft', features: ['3 Bedrooms', 'Garage'], badgeColor: 'bg-[#002E1E]' },
    { type: 'MULTI FAMILY', location: 'Boston, Massachusetts', price: '$650,000', specs: '4 bed • 3 bath • 2800 sqft', features: ['4 Bedrooms', 'Duplex'], badgeColor: 'bg-[#1C2B24]' }
  ];

  // --- Render Live Dashboard (View 2) ---
  if (isLiveView) {
    return (
      <div className="flex flex-col animate-in fade-in duration-500 -mt-8 -mx-8 h-[calc(100vh-140px)]">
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
          <aside className="w-[320px] border-r border-brand-bdr bg-[#FAF8F4] p-6 flex flex-col gap-6 overflow-y-auto">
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
                    <Phone size={14} className="text-brand-g5" />
                    <span className="text-[13px] text-brand-t1 font-medium">{phone}</span>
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
                <span className="bg-brand-g0 text-brand-g5 text-[10px] font-bold px-2.5 py-1 rounded-full border border-brand-g1/50">ACTIVE</span>
              </div>
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-brand-t3 uppercase font-bold tracking-wider">Call SID</span>
                  <span className="text-brand-t1 font-mono truncate max-w-[140px]">{activeCallId}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-brand-t3 uppercase font-bold tracking-wider">Duration</span>
                  <span className="text-brand-g5 font-bold">{formatDuration(elapsed)}</span>
                </div>
              </div>
              <div className="mt-auto pt-8 flex flex-col items-end">
                <span className="text-brand-t3 text-[10px] font-bold uppercase tracking-widest mb-1">Elapsed</span>
                <span className="text-4xl font-serif italic text-brand-g5">{formatDuration(elapsed)}</span>
              </div>
            </div>
          </aside>

          {/* Main Activity Timeline */}
          <main className="flex-1 overflow-y-auto p-10 bg-white">
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-serif italic text-brand-g3">Live Activity</h2>
                <Button variant="ghost" className="text-brand-t3 text-xs" onClick={() => setIsLiveView(false)}>
                  Back to Console
                </Button>
              </div>

              <div className="space-y-4">
                {timeline.map((item: any, idx) => {
                  const isTranscript = item.type === 'TRANSCRIPT';
                  return (
                    <div 
                      key={idx}
                      className={cn(
                        "flex gap-6 p-5 rounded-2xl border bg-white shadow-sm animate-in fade-in slide-in-from-bottom-2",
                        isTranscript ? "border-l-[6px] border-l-blue-400" : "border-l-[6px] border-l-brand-g3"
                      )}
                    >
                      <div className="w-20 pt-1">
                        <span className="text-[13px] font-medium text-brand-t2">
                          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex-1 space-y-3">
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-brand-g0 text-brand-g5 border border-brand-g1">
                          {item.type}
                        </span>
                        <p className="text-[14px] text-brand-t1 font-medium">{item.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // --- Render Main Console (View 1) ---
  return (
    <div className="w-full space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div>
          <h1 className="text-[#03624A] text-3xl md:text-4xl font-serif italic leading-tight">PCG Voice Intelligence</h1>
          <p className="text-[#03624A] text-[10px] font-bold tracking-[0.2em] mt-1 opacity-80 uppercase">
            ADVANCED AI CONTROL CONSOLE
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E8E4DE] rounded-full self-start">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-semibold text-[#8BA399]">System Operational</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[
          { label: 'CONCURRENT TRACKS', value: '0', sub: 'Calls' },
          { label: 'TOTAL PROCESSED', value: '0', sub: 'Leads' },
          { label: 'UPTIME METRIC', value: '0', sub: 'Seconds' }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-[#3A9E78] tracking-wider mb-4 uppercase">{stat.label}</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-serif italic text-[#1C2B24]">{stat.value}</span>
              <span className="text-[14px] text-[#8BA399] font-medium">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Outbound Initiation */}
        <div className="lg:col-span-4 bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Phone size={16} className="text-[#03624A]" />
            <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Outbound Initiation</h3>
          </div>
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#3A9E78] uppercase tracking-widest">LEAD PHONE (E.164)</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 000 0000" className="h-11 bg-brand-g0/10 border-[#E8E4DE]" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#3A9E78] uppercase tracking-widest">FULL LEGAL NAME</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="h-11 bg-brand-g0/10 border-[#E8E4DE]" />
            </div>
            <Button 
              onClick={handleInitiateCall} 
              disabled={isInitiating || !name || !phone}
              className="w-full h-11 bg-brand-g5 hover:bg-brand-g7 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-lg shadow-brand-g5/20"
            >
              {isInitiating ? <Loader2 className="animate-spin" /> : "Begin AI Session"}
            </Button>
          </div>
        </div>

        {/* Recent Call Registry */}
        <div className="lg:col-span-8 bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm flex flex-col min-h-[300px]">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={16} className="text-[#03624A]" />
            <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Recent Call Registry</h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center opacity-40">
            <ClipboardList size={32} className="text-[#8BA399] mb-3" />
            <p className="text-[12px] text-[#8BA399]">No historical records found.</p>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white border border-[#E8E4DE] rounded-[18px] p-8 shadow-sm flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <CheckCircle2 size={16} className="text-[#3A9E78]" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Call Summary</h3>
        </div>
        <p className="text-sm font-serif italic text-brand-t3 py-8">Complete a call to see the summary here.</p>
      </div>

      {/* Advisory Section */}
      <div className="bg-white border border-[#E8E4DE] rounded-[18px] p-8 shadow-sm flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <ClipboardList size={16} className="text-brand-g3" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Scheduled Advisor Calls</h3>
        </div>
        <p className="text-sm font-serif italic text-brand-t3 py-8">No advisory sessions scheduled.</p>
      </div>

      {/* Property Inventory */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Home size={18} className="text-[#03624A]" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Available Property Inventory</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((prop, i) => (
            <div key={i} className="bg-white border border-[#E8E4DE] rounded-[18px] p-5 shadow-sm space-y-4">
              <div className={cn("inline-block px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase", prop.badgeColor)}>
                {prop.type}
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-[#1C2B24]">{prop.location}</h4>
                <p className="text-xl font-serif italic text-[#03624A] mt-1">{prop.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentDialer;
