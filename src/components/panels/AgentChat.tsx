"use client";

import React, { useState, useEffect } from 'react';
import { 
  Send, 
  MessageSquare, 
  Loader2, 
  User,
  TrendingUp,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageService } from '@/services/message.service';

const AgentChat: React.FC = () => {
  // Frontend-only state for UI simulation
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [context, setContext] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);

  // Preparation for future backend integration
  useEffect(() => {
    // MessageService.getConversations().then(setConversations);
  }, []);

  const handleSendSms = async () => {
    if (!phone) return;
    setIsSending(true);
    // Future API call: 
    // await MessageService.sendSms({ phone, name, context });
    setTimeout(() => {
      setIsSending(false);
      // Logic for view switch or feedback goes here
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 pb-10">
      {/* Header section from image */}
      <div className="flex items-center gap-4">
        <h1 className="text-[32px] font-bold text-[#1C2B24]">Timmy</h1>
        <div className="px-3 py-1 bg-white/50 border border-[#E8E4DE] rounded-full">
          <span className="text-[9px] font-bold text-[#8BA399] uppercase tracking-[0.2em]">PCG SMS AI • BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[700px]">
        
        {/* CONVERSATIONS - Left Column */}
        <div className="lg:col-span-2 bg-[#F7F5F1] rounded-[32px] border border-[#E8E4DE] flex flex-col overflow-hidden shadow-sm">
          <div className="p-7">
            <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.2em]">CONVERSATIONS</h4>
          </div>
          <div className="flex-1 flex items-center justify-center p-6 text-center">
            {conversations.length === 0 ? (
              <p className="text-[13px] text-[#8BA399]">No conversations yet.</p>
            ) : (
              <div className="w-full space-y-2">
                {/* Future map for conversations */}
              </div>
            )}
          </div>
        </div>

        {/* MIDDLE CHAT WORKSPACE */}
        <div className="lg:col-span-7 bg-[#F7F5F1] rounded-[32px] border border-[#E8E4DE] flex flex-col items-center justify-center text-center p-12 shadow-sm">
          <p className="text-[15px] text-[#8BA399] font-medium">Select or start a conversation</p>
        </div>

        {/* RIGHT PANEL - Forms & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1">
          
          {/* START OUTBOUND SMS Form */}
          <div className="bg-white rounded-[32px] border border-[#E8E4DE] p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.15em]">START OUTBOUND SMS</h4>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">PHONE (E.164 FORMAT)</label>
                <Input 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)} 
                  placeholder="+917075326111" 
                  className="h-11 bg-white border-[#E8E4DE] rounded-2xl text-[13px]" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">NAME</label>
                <Input 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  placeholder="Sarah" 
                  className="h-11 bg-white border-[#E8E4DE] rounded-2xl text-[13px]" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">CONTEXT (OPTIONAL)</label>
                <Textarea 
                  value={context} 
                  onChange={e => setContext(e.target.value)} 
                  placeholder="Interested in buying a home in Texas..." 
                  className="bg-white border-[#E8E4DE] rounded-2xl min-h-[100px] text-[13px] resize-none" 
                />
              </div>
              <Button 
                onClick={handleSendSms}
                disabled={isSending || !phone}
                className="w-full bg-[#24314A] hover:bg-[#1C2B24] text-white rounded-full h-12 text-[11px] font-bold uppercase tracking-[0.1em] shadow-lg transition-all"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "SEND OPENING TEXT"}
              </Button>
            </div>
          </div>

          {/* STATS Section */}
          <div className="bg-white rounded-[32px] border border-[#E8E4DE] p-7 space-y-6 shadow-sm">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.15em]">STATS</h4>
              <h4 className="text-[9px] font-bold text-[#8BA399] uppercase tracking-[0.15em] opacity-60">LIVE DISTRIBUTION</h4>
            </div>
            
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-[42px] font-bold text-[#1C2B24] leading-none">0</p>
                <p className="text-[9px] font-bold text-[#8BA399] uppercase tracking-widest">TOTAL SESSIONS</p>
              </div>
              
              <div className="flex-1 max-w-[140px] space-y-3 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-medium text-[#4A6155]">
                    <span>Active sessions</span>
                    <span>0</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F0EDE8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4CECC] rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-medium text-[#4A6155]">
                    <span>Total sessions</span>
                    <span>0</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F0EDE8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4CECC] rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-medium text-[#4A6155]">
                    <span>Leads captured</span>
                    <span>0</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F0EDE8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4CECC] rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-[#F0EDE8]">
              <div>
                <p className="text-[10px] font-medium text-[#4A6155]">Active ratio</p>
                <p className="text-sm font-bold text-[#1C2B24]">0%</p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-[#4A6155]">Lead conversion</p>
                <p className="text-sm font-bold text-[#1C2B24]">0%</p>
              </div>
            </div>
          </div>

          {/* SCHEDULES Section */}
          <div className="bg-white rounded-[32px] border border-[#E8E4DE] p-7 space-y-5 shadow-sm">
            <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.15em]">SCHEDULES</h4>
            <div className="py-4 text-center">
              <p className="text-[12px] text-[#8BA399]">No schedules yet.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgentChat;