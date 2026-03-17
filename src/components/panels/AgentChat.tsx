"use client";

import React, { useState, useMemo } from 'react';
import { 
  Send, 
  MessageSquare, 
  Loader2, 
  User,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { collection, addDoc, query, orderBy, limit, serverTimestamp } from 'firebase/firestore';
import { useFirestore, useCollection } from '@/firebase';

const AgentChat: React.FC = () => {
  const db = useFirestore();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [context, setContext] = useState('');
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  // Fetch all messages to group into conversations
  const messagesQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'messages'), orderBy('created_at', 'desc'), limit(100));
  }, [db]);

  const { data: allMessages, loading: messagesLoading } = useCollection(messagesQuery);

  // Group messages by phone number for the "Conversations" list
  const conversations = useMemo(() => {
    if (!allMessages) return [];
    const groups: Record<string, any> = {};
    allMessages.forEach(msg => {
      if (!groups[msg.phone_number]) {
        groups[msg.phone_number] = msg;
      }
    });
    return Object.values(groups);
  }, [allMessages]);

  const activeMessages = useMemo(() => {
    if (!allMessages || !selectedChat) return [];
    return allMessages
      .filter(m => m.phone_number === selectedChat)
      .sort((a, b) => (a.created_at?.seconds || 0) - (b.created_at?.seconds || 0));
  }, [allMessages, selectedChat]);

  const handleSendOpeningText = async () => {
    if (!db || !phone) return;
    setIsSending(true);

    try {
      await addDoc(collection(db, 'messages'), {
        phone_number: phone,
        lead_name: name,
        message: context || "Interested in buying a home...",
        sender: 'agent',
        created_at: serverTimestamp()
      });
      setSelectedChat(phone);
      setContext('');
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      {/* Brand Header */}
      <div className="flex items-center gap-4">
        <h1 className="text-[28px] font-serif italic text-brand-t1">Timmy</h1>
        <div className="px-3 py-1 bg-white/50 border border-brand-bdr rounded-full">
          <span className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.15em]">PCG SMS AI • BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-180px)] min-h-[650px]">
        
        {/* Left Column: CONVERSATIONS */}
        <div className="lg:col-span-2 bg-[#F2EDE4]/40 rounded-[28px] border border-brand-bdr flex flex-col overflow-hidden">
          <div className="p-6">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Conversations</h4>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-1">
            {messagesLoading ? (
              <div className="flex justify-center py-4"><Loader2 className="animate-spin text-brand-t3" size={16} /></div>
            ) : conversations.length === 0 ? (
              <p className="text-[12px] text-brand-t3 py-4">No conversations yet.</p>
            ) : (
              conversations.map((chat) => (
                <button
                  key={chat.phone_number}
                  onClick={() => setSelectedChat(chat.phone_number)}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl transition-all flex items-center gap-3",
                    selectedChat === chat.phone_number 
                      ? "bg-white shadow-sm border border-brand-bdr" 
                      : "hover:bg-white/50"
                  )}
                >
                  <div className="w-8 h-8 rounded-full bg-brand-g0 flex items-center justify-center shrink-0">
                    <User size={14} className="text-brand-g5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-brand-t1 truncate">{chat.lead_name || chat.phone_number}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Middle Column: Chat Workspace */}
        <div className="lg:col-span-7 bg-[#F2EDE4]/40 rounded-[28px] border border-brand-bdr flex flex-col items-center justify-center relative overflow-hidden">
          {!selectedChat ? (
            <div className="text-center">
              <p className="text-[15px] text-brand-t3 font-medium">Select or start a conversation</p>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col bg-[#F2EDE4]/20">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-8 space-y-4">
                {activeMessages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.sender === 'agent' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[75%] p-4 rounded-[20px] text-[13px] shadow-sm leading-relaxed",
                      msg.sender === 'agent' 
                        ? "bg-brand-t1 text-white rounded-tr-none" 
                        : "bg-white text-brand-t1 rounded-tl-none border border-brand-bdr"
                    )}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-6 bg-white/50 border-t border-brand-bdr">
                <div className="bg-white rounded-xl p-2 flex items-center gap-2 border border-brand-bdr">
                  <Input placeholder="Type a message..." className="border-none focus-visible:ring-0 text-sm shadow-none" />
                  <Button size="icon" className="bg-brand-t1 hover:bg-black rounded-lg shrink-0">
                    <Send size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Outbound & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-5 overflow-y-auto pr-1">
          
          {/* START OUTBOUND SMS Form */}
          <div className="bg-[#F2EDE4]/40 rounded-[28px] border border-brand-bdr p-7 space-y-6">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Start Outbound SMS</h4>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.12em]">Phone (E.164 Format)</label>
                <Input 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+917075326111" 
                  className="bg-white border-brand-bdr rounded-xl h-11 text-[13px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.12em]">Name</label>
                <Input 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Sarah" 
                  className="bg-white border-brand-bdr rounded-xl h-11 text-[13px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.12em]">Context (Optional)</label>
                <Textarea 
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  placeholder="Interested in buying a home in Texas..." 
                  className="bg-white border-brand-bdr rounded-xl min-h-[90px] text-[13px] resize-none"
                />
              </div>

              <Button 
                onClick={handleSendOpeningText}
                disabled={isSending || !phone}
                className="w-full bg-brand-t1 hover:bg-black text-white rounded-xl h-12 text-[11px] font-bold uppercase tracking-[0.15em] shadow-md transition-all active:scale-95"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "Send Opening Text"}
              </Button>
            </div>
          </div>

          {/* STATS Panel */}
          <div className="bg-[#F2EDE4]/40 rounded-[28px] border border-brand-bdr p-7 space-y-6">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Stats</h4>

            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[32px] font-serif italic text-brand-t1 leading-none">{conversations.length}</p>
                  <p className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.1em] mt-2">Total Sessions</p>
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.1em]">Live Distribution</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Active sessions', value: 0 },
                  { label: 'Total sessions', value: conversations.length },
                  { label: 'Leads captured', value: 0 }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-[11px]">
                    <span className="text-brand-t3">{item.label}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-[80px] h-2 bg-white rounded-full overflow-hidden">
                        <div className="h-full bg-brand-bdr" style={{ width: '0%' }}></div>
                      </div>
                      <span className="font-bold text-brand-t1 min-w-[12px] text-right">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-brand-t3">Active ratio</span>
                  <span className="font-bold text-brand-t1">0%</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-brand-t3">Lead conversion</span>
                  <span className="font-bold text-brand-t1">0%</span>
                </div>
              </div>
            </div>
          </div>

          {/* SCHEDULES Panel */}
          <div className="bg-[#F2EDE4]/40 rounded-[28px] border border-brand-bdr p-7 space-y-4">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Schedules</h4>
            <p className="text-[12px] text-brand-t3 py-2">No schedules yet.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgentChat;