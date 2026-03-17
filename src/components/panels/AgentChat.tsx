
"use client";

import React, { useState, useMemo } from 'react';
import { 
  Send, 
  MessageSquare, 
  Loader2, 
  User,
  ChevronRight,
  TrendingUp,
  Clock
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
      setPhone('');
      setName('');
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
        <h1 className="text-[32px] font-serif italic text-brand-t1">Timmy</h1>
        <div className="px-3 py-1 bg-white/50 border border-brand-bdr rounded-full">
          <span className="text-[9px] font-bold text-brand-t3 uppercase tracking-[0.2em]">PCG SMS AI • BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-180px)] min-h-[700px]">
        
        {/* Left Column: CONVERSATIONS */}
        <div className="lg:col-span-2 bg-white/40 rounded-[28px] border border-brand-bdr flex flex-col overflow-hidden shadow-sm">
          <div className="p-6">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.15em]">Conversations</h4>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-2">
            {messagesLoading ? (
              <div className="flex justify-center py-4"><Loader2 className="animate-spin text-brand-t3" size={16} /></div>
            ) : conversations.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-[11px] text-brand-t3">No messages yet.</p>
              </div>
            ) : (
              conversations.map((chat) => (
                <button
                  key={chat.phone_number}
                  onClick={() => setSelectedChat(chat.phone_number)}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl transition-all flex items-center gap-3 border",
                    selectedChat === chat.phone_number 
                      ? "bg-white shadow-md border-brand-g3" 
                      : "bg-white/50 border-transparent hover:bg-white hover:border-brand-bdr"
                  )}
                >
                  <div className="w-9 h-9 rounded-full bg-brand-g0 flex items-center justify-center shrink-0 border border-brand-g1/30">
                    <User size={16} className="text-brand-g5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-brand-t1 truncate">{chat.lead_name || chat.phone_number}</p>
                    <p className="text-[10px] text-brand-t3 truncate">Active session</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Middle Column: Chat Workspace */}
        <div className="lg:col-span-7 bg-white/40 rounded-[28px] border border-brand-bdr flex flex-col relative overflow-hidden shadow-sm">
          {!selectedChat ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 gap-4">
              <div className="w-16 h-16 bg-brand-g0 rounded-full flex items-center justify-center">
                <MessageSquare className="text-brand-g5" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-serif italic text-brand-t1">Chat workspace</h3>
                <p className="text-[13px] text-brand-t3 max-w-xs mx-auto mt-1">Select a lead from the left or start a new outbound conversation.</p>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              {/* Chat Header */}
              <div className="p-5 border-b border-brand-bdr bg-white/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-g5 flex items-center justify-center">
                    <User size={14} className="text-white" />
                  </div>
                  <p className="text-sm font-bold text-brand-t1">{selectedChat}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-brand-t3 uppercase tracking-wider">Live Bridge</span>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {activeMessages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.sender === 'agent' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[80%] p-4 rounded-[22px] text-[14px] shadow-sm leading-relaxed",
                      msg.sender === 'agent' 
                        ? "bg-brand-t1 text-white rounded-tr-none" 
                        : "bg-white text-brand-t1 rounded-tl-none border border-brand-bdr"
                    )}>
                      {msg.message}
                      <div className={cn(
                        "text-[9px] mt-2 font-medium opacity-60",
                        msg.sender === 'agent' ? "text-right" : "text-left"
                      )}>
                        {msg.created_at?.seconds ? new Date(msg.created_at.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Now'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-6 bg-white/50 border-t border-brand-bdr">
                <div className="bg-white rounded-2xl p-2.5 flex items-center gap-3 border border-brand-bdr shadow-sm">
                  <Input placeholder="Type a message..." className="border-none focus-visible:ring-0 text-sm shadow-none flex-1" />
                  <Button size="icon" className="bg-brand-t1 hover:bg-black rounded-xl shrink-0 h-10 w-10">
                    <Send size={18} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Outbound & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1 pb-6">
          
          {/* START OUTBOUND SMS Form */}
          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">Start Outbound SMS</h4>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.1em]">PHONE (E.164 FORMAT)</label>
                <Input 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+1 555 000 0000" 
                  className="bg-brand-g0/20 border-brand-bdr rounded-xl h-11 text-[13px] focus:border-brand-g3"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.1em]">NAME</label>
                <Input 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Lead name" 
                  className="bg-brand-g0/20 border-brand-bdr rounded-xl h-11 text-[13px] focus:border-brand-g3"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.1em]">CONTEXT (OPTIONAL)</label>
                <Textarea 
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  placeholder="Why are we reaching out?" 
                  className="bg-brand-g0/20 border-brand-bdr rounded-xl min-h-[90px] text-[13px] resize-none focus:border-brand-g3"
                />
              </div>

              <Button 
                onClick={handleSendOpeningText}
                disabled={isSending || !phone}
                className="w-full bg-brand-g3 hover:bg-brand-g5 text-white rounded-full h-12 text-[11px] font-bold uppercase tracking-[0.2em] shadow-lg shadow-brand-g3/20 transition-all active:scale-[0.98]"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "SEND"}
              </Button>
            </div>
          </div>

          {/* STATS Panel */}
          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">STATS</h4>

            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[36px] font-serif italic text-brand-t1 leading-none">{conversations.length}</p>
                  <p className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.1em] mt-2">TOTAL SESSIONS</p>
                </div>
                <div className="bg-brand-g0 p-2 rounded-lg">
                   <TrendingUp className="text-brand-g5" size={20} />
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex flex-col gap-2">
                   <div className="flex justify-between items-center text-[10px] font-bold uppercase text-brand-t3">
                      <span>LIVE DISTRIBUTION</span>
                      <span className="text-brand-g5">0%</span>
                   </div>
                   <div className="w-full h-2 bg-brand-g0 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-g3 transition-all duration-1000" style={{ width: '0%' }}></div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-brand-g0/30 p-4 rounded-2xl border border-brand-bdr/50">
                    <p className="text-[10px] font-bold text-brand-t3 uppercase">ACTIVE</p>
                    <p className="text-xl font-serif italic text-brand-g5 mt-1">0</p>
                  </div>
                  <div className="bg-brand-g0/30 p-4 rounded-2xl border border-brand-bdr/50">
                    <p className="text-[10px] font-bold text-brand-t3 uppercase">PENDING</p>
                    <p className="text-xl font-serif italic text-brand-t1 mt-1">0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SCHEDULES Panel */}
          <div className="bg-white rounded-[28px] border border-brand-bdr p-7 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-brand-t3" />
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-[0.2em]">SCHEDULES</h4>
            </div>
            <div className="py-4 border-2 border-dashed border-brand-bdr rounded-2xl flex items-center justify-center">
              <p className="text-[11px] text-brand-t3 font-medium">No schedules active</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgentChat;
