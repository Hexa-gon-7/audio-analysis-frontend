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
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [context, setContext] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);

  useEffect(() => {
    MessageService.getConversations().then(setConversations);
  }, []);

  const handleSendSms = async () => {
    if (!phone) return;
    setIsSending(true);
    try {
      await MessageService.sendSms({ phone, name, context });
      setPhone(''); setName(''); setContext('');
      // Reload conversations
      MessageService.getConversations().then(setConversations);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center gap-4">
        <h1 className="text-[32px] font-serif italic text-brand-t1">Timmy</h1>
        <div className="px-3 py-1 bg-white/50 border border-brand-bdr rounded-full">
          <span className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.2em]">PCG SMS AI • BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-180px)] min-h-[700px]">
        {/* Conversations List */}
        <div className="lg:col-span-2 bg-white/40 rounded-[28px] border border-brand-bdr flex flex-col overflow-hidden">
          <div className="p-6">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Conversations</h4>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-2">
            {conversations.map((chat) => (
              <button key={chat.phone_number} className="w-full text-left p-4 rounded-2xl bg-white border border-transparent hover:border-brand-bdr transition-all flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-g0 flex items-center justify-center shrink-0">
                  <User size={16} className="text-brand-g5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-brand-t1 truncate">{chat.lead_name || chat.phone_number}</p>
                  <p className="text-[10px] text-brand-t3">Active session</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Workspace */}
        <div className="lg:col-span-7 bg-white/40 rounded-[28px] border border-brand-bdr flex flex-col items-center justify-center text-center p-12">
          <div className="w-16 h-16 bg-brand-g0 rounded-full flex items-center justify-center mb-4">
            <MessageSquare className="text-brand-g5" size={24} />
          </div>
          <h3 className="text-lg font-serif italic text-brand-t1">Chat workspace</h3>
          <p className="text-[13px] text-brand-t3 mt-1">Select a lead to start messaging.</p>
        </div>

        {/* Outbound Form & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto">
          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">START OUTBOUND SMS</h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-t3 uppercase">PHONE (E.164 FORMAT)</label>
                <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 555 000 0000" className="bg-brand-g0/10 border-brand-bdr rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-t3 uppercase">NAME</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="Lead name" className="bg-brand-g0/10 border-brand-bdr rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-t3 uppercase">CONTEXT (OPTIONAL)</label>
                <Textarea value={context} onChange={e => setContext(e.target.value)} placeholder="Why are we reaching out?" className="bg-brand-g0/10 border-brand-bdr rounded-xl min-h-[90px]" />
              </div>
              <Button 
                onClick={handleSendSms}
                disabled={isSending || !phone}
                className="w-full bg-brand-g5 hover:bg-brand-g7 text-white rounded-full h-11 text-xs font-bold uppercase tracking-widest shadow-lg shadow-brand-g5/20"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "SEND"}
              </Button>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">STATS</h4>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[36px] font-serif italic text-brand-t1 leading-none">{conversations.length}</p>
                <p className="text-[10px] font-bold text-brand-t3 uppercase mt-2">TOTAL SESSIONS</p>
              </div>
              <TrendingUp className="text-brand-g5" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-brand-t3" />
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">SCHEDULES</h4>
            </div>
            <p className="text-[11px] text-brand-t3 text-center py-4 border-2 border-dashed border-brand-bdr rounded-xl">No active schedules</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentChat;
