"use client";

import React, { useState, useMemo } from 'react';
import { 
  Send, 
  User, 
  MessageSquare, 
  Loader2, 
  Phone, 
  MoreVertical,
  BarChart3,
  Calendar,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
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
    if (!db || !phone || !context) return;
    setIsSending(true);

    try {
      await addDoc(collection(db, 'messages'), {
        phone_number: phone,
        lead_name: name,
        message: context,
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
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Brand Header */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-brand-t1">Timmy</h1>
        <div className="px-3 py-1 bg-brand-g0 border border-brand-bdr rounded-full">
          <span className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">PCG SMS AI / BOND STREET MORTGAGE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-220px)]">
        
        {/* Left Column: Conversations List */}
        <div className="lg:col-span-2 bg-[#F5F2ED] rounded-[24px] border border-brand-bdr p-5 flex flex-col gap-4 overflow-hidden">
          <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Conversations</h4>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {messagesLoading ? (
              <div className="flex justify-center py-4"><Loader2 className="animate-spin text-brand-t3" size={16} /></div>
            ) : conversations.length === 0 ? (
              <p className="text-[11px] text-brand-t3 text-center py-10">No conversations yet.</p>
            ) : (
              conversations.map((chat) => (
                <button
                  key={chat.phone_number}
                  onClick={() => setSelectedChat(chat.phone_number)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl transition-all border",
                    selectedChat === chat.phone_number 
                      ? "bg-white border-brand-bdr shadow-sm" 
                      : "border-transparent hover:bg-white/50"
                  )}
                >
                  <p className="text-[12px] font-bold text-brand-t1 truncate">{chat.lead_name || chat.phone_number}</p>
                  <p className="text-[10px] text-brand-t3 truncate mt-0.5">{chat.message}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Middle Column: Chat Workspace */}
        <div className="lg:col-span-7 bg-[#F5F2ED] rounded-[24px] border border-brand-bdr flex flex-col items-center justify-center relative overflow-hidden">
          {!selectedChat ? (
            <div className="text-center space-y-2 opacity-60">
              <MessageSquare size={32} className="mx-auto text-brand-t3" />
              <p className="text-[14px] text-brand-t3 font-medium">Select or start a conversation</p>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col p-6">
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {activeMessages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.sender === 'agent' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[80%] p-4 rounded-[20px] text-[13px] shadow-sm",
                      msg.sender === 'agent' ? "bg-[#1E293B] text-white rounded-tr-none" : "bg-white text-brand-t1 rounded-tl-none border border-brand-bdr"
                    )}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-brand-bdr/50">
                <div className="bg-white rounded-xl p-2 flex items-center gap-2 border border-brand-bdr shadow-sm">
                  <Input placeholder="Type a message..." className="border-none focus-visible:ring-0 text-sm shadow-none" />
                  <Button size="icon" className="bg-[#1E293B] hover:bg-slate-800 rounded-lg shrink-0">
                    <Send size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Outbound & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-5 overflow-y-auto pr-1">
          
          {/* Outbound SMS Form */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-5 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Start Outbound SMS</h4>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Phone (E.164 Format)</label>
                <Input 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+917075526111" 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl h-10 text-[13px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Name</label>
                <Input 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Sarah" 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl h-10 text-[13px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Context (Optional)</label>
                <Textarea 
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  placeholder="Interested in buying a home in Texas." 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl min-h-[80px] text-[13px] resize-none"
                />
              </div>

              <Button 
                onClick={handleSendOpeningText}
                disabled={isSending || !phone || !context}
                className="w-full bg-[#1E293B] hover:bg-slate-800 text-white rounded-full h-11 text-[11px] font-bold uppercase tracking-widest shadow-md transition-all active:scale-95"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "Send Opening Text"}
              </Button>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-6 shadow-sm">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Stats</h4>
              <BarChart3 size={14} className="text-brand-t3" />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-3xl font-bold text-brand-t1">0</p>
                <p className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest mt-1">Total Sessions</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-brand-t3">Live Distribution</span>
                </div>
                
                {[
                  { label: 'Active sessions', value: 0 },
                  { label: 'Total sessions', value: 0 },
                  { label: 'Leads captured', value: 0 }
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] text-brand-t2 font-medium">
                      <span>{item.label}</span>
                      <span className="font-bold">{item.value}</span>
                    </div>
                    <Progress value={item.value} className="h-1 bg-brand-g0" />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <p className="text-[10px] text-brand-t3 font-medium">Active ratio</p>
                  <p className="text-sm font-bold text-brand-t1">0%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-brand-t3 font-medium">Lead conversion</p>
                  <p className="text-sm font-bold text-brand-t1">0%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedules Panel */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-5 shadow-sm">
             <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Schedules</h4>
              <Calendar size={14} className="text-brand-t3" />
            </div>
            <p className="text-[11px] text-brand-t3 text-center py-4 italic">No schedules yet.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgentChat;