"use client";

import React, { useState, useMemo } from 'react';
import { 
  Loader2, 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageService } from '@/services/message.service';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

const AgentChat: React.FC = () => {
  const db = useFirestore();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [context, setContext] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Firestore subscription for real-time messages
  const messagesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'messages'), orderBy('created_at', 'desc'), limit(20));
  }, [db]);

  const { data: conversations, loading } = useCollection(messagesQuery);

  const handleSendSms = async () => {
    if (!phone || !db) return;
    setIsSending(true);
    try {
      await MessageService.sendSms(db, { phone, name, context });
      setPhone('');
      setName('');
      setContext('');
    } catch (error) {
      console.error("Failed to send SMS:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center gap-4">
        <h1 className="text-[32px] font-bold text-[#1C2B24]">Timmy</h1>
        <div className="px-3 py-1 bg-white/50 border border-[#E8E4DE] rounded-full">
          <span className="text-[9px] font-bold text-[#8BA399] uppercase tracking-[0.2em]">PCG SMS AI • BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[700px]">
        <div className="lg:col-span-2 bg-[#F7F5F1] rounded-[32px] border border-[#E8E4DE] flex flex-col overflow-hidden shadow-sm">
          <div className="p-7 border-b border-[#E8E4DE]">
            <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.2em]">CONVERSATIONS</h4>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? (
              <div className="flex justify-center p-4"><Loader2 className="animate-spin text-brand-t3" size={20} /></div>
            ) : conversations?.length === 0 ? (
              <p className="text-[13px] text-[#8BA399] text-center mt-4">No conversations yet.</p>
            ) : (
              conversations?.map((conv) => (
                <div key={conv.id} className="p-3 bg-white rounded-2xl border border-[#E8E4DE] shadow-sm cursor-pointer hover:bg-brand-g0 transition-colors">
                  <p className="text-[12px] font-bold text-brand-t1">{conv.lead_name || 'Anonymous'}</p>
                  <p className="text-[10px] text-brand-t3 truncate">{conv.phone_number}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F7F5F1] rounded-[32px] border border-[#E8E4DE] flex flex-col items-center justify-center text-center p-12 shadow-sm">
          <p className="text-[15px] text-[#8BA399] font-medium">Select or start a conversation</p>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1">
          <div className="bg-white rounded-[32px] border border-[#E8E4DE] p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.15em]">START OUTBOUND SMS</h4>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">PHONE (E.164 FORMAT)</label>
                <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 256 717 6541" className="h-11 bg-white border-[#E8E4DE] rounded-2xl text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">NAME</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="Sarah" className="h-11 bg-white border-[#E8E4DE] rounded-2xl text-[13px]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8BA399] uppercase tracking-wider">CONTEXT (OPTIONAL)</label>
                <Textarea value={context} onChange={e => setContext(e.target.value)} placeholder="Interested in buying a home..." className="bg-white border-[#E8E4DE] rounded-2xl min-h-[100px] text-[13px] resize-none" />
              </div>
              <Button 
                onClick={handleSendSms}
                disabled={isSending || !phone}
                className="w-full bg-[#1C2B24] hover:bg-[#03624A] text-white rounded-full h-12 text-[11px] font-bold uppercase tracking-[0.1em] shadow-lg transition-all"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "SEND"}
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-[#E8E4DE] p-7 space-y-6 shadow-sm">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-[#8BA399] uppercase tracking-[0.15em]">STATS</h4>
              <h4 className="text-[9px] font-bold text-[#8BA399] uppercase tracking-[0.15em] opacity-60">LIVE DISTRIBUTION</h4>
            </div>
            
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-[42px] font-bold text-[#1C2B24] leading-none">{conversations?.length || 0}</p>
                <p className="text-[9px] font-bold text-[#8BA399] uppercase tracking-widest">TOTAL SESSIONS</p>
              </div>
              
              <div className="flex-1 max-w-[140px] space-y-3 pt-2">
                {[
                  { label: 'Active sessions', val: 0 },
                  { label: 'Total sessions', val: conversations?.length || 0 },
                  { label: 'Leads captured', val: 0 }
                ].map((s, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-medium text-[#4A6155]">
                      <span>{s.label}</span>
                      <span>{s.val}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#F0EDE8] rounded-full overflow-hidden">
                      <div className="h-full bg-[#D4CECC] rounded-full" style={{ width: '0%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentChat;
