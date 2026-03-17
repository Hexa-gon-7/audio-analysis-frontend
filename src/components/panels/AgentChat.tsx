"use client";

import React, { useState, useMemo } from 'react';
import { 
  Send, 
  MessageSquare, 
  Loader2, 
  BarChart3,
  Calendar,
  ChevronRight,
  User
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
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      {/* Brand Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <h1 className="text-2xl font-bold text-brand-t1 font-serif italic">Timmy Chat Agent</h1>
        <div className="px-3 py-1 bg-brand-g0 border border-brand-bdr rounded-full self-start">
          <span className="text-[9px] font-bold text-brand-g5 uppercase tracking-widest">PCG SMS AI • BOND STREET</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[600px] lg:h-[calc(100vh-180px)]">
        
        {/* Left Column: Conversations List */}
        <div className="lg:col-span-3 xl:col-span-2 bg-white rounded-[24px] border border-brand-bdr flex flex-col overflow-hidden">
          <div className="p-5 border-b border-brand-bdr">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Recent Chats</h4>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {messagesLoading ? (
              <div className="flex justify-center py-4"><Loader2 className="animate-spin text-brand-t3" size={16} /></div>
            ) : conversations.length === 0 ? (
              <p className="text-[11px] text-brand-t3 text-center py-10 italic">No conversations found</p>
            ) : (
              conversations.map((chat) => (
                <button
                  key={chat.phone_number}
                  onClick={() => setSelectedChat(chat.phone_number)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl transition-all border flex items-center gap-3",
                    selectedChat === chat.phone_number 
                      ? "bg-brand-g0 border-brand-g1 shadow-sm" 
                      : "border-transparent hover:bg-brand-g0/50"
                  )}
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-brand-bdr flex items-center justify-center shrink-0">
                    <User size={14} className="text-brand-t2" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-bold text-brand-t1 truncate">{chat.lead_name || chat.phone_number}</p>
                    <p className="text-[10px] text-brand-t3 truncate mt-0.5">{chat.message}</p>
                  </div>
                  <ChevronRight size={12} className="text-brand-t3" />
                </button>
              ))
            )}
          </div>
        </div>

        {/* Middle Column: Chat Workspace */}
        <div className="lg:col-span-6 xl:col-span-7 bg-white rounded-[24px] border border-brand-bdr flex flex-col relative overflow-hidden shadow-sm">
          {!selectedChat ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-10 space-y-4">
              <div className="w-16 h-16 bg-brand-g0 rounded-2xl flex items-center justify-center">
                <MessageSquare size={32} className="text-brand-g5" />
              </div>
              <div>
                <p className="text-[16px] text-brand-t1 font-medium">Select a Conversation</p>
                <p className="text-[13px] text-brand-t3 mt-1">Pick a contact from the left to start chatting</p>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-brand-bdr flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-g5 flex items-center justify-center text-white font-bold text-xs">
                    {conversations.find(c => c.phone_number === selectedChat)?.lead_name?.[0] || '?'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-t1">{selectedChat}</p>
                    <p className="text-[10px] text-emerald-500 font-medium uppercase tracking-wider">Active Stream</p>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {activeMessages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.sender === 'agent' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[85%] sm:max-w-[70%] p-4 rounded-[20px] text-[13px] shadow-sm leading-relaxed",
                      msg.sender === 'agent' 
                        ? "bg-brand-g5 text-white rounded-tr-none" 
                        : "bg-brand-g0 text-brand-t1 rounded-tl-none border border-brand-g1/50"
                    )}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-brand-cream/30 border-t border-brand-bdr">
                <div className="bg-white rounded-xl p-2 flex items-center gap-2 border border-brand-bdr shadow-inner">
                  <Input placeholder="Compose message..." className="border-none focus-visible:ring-0 text-sm shadow-none bg-transparent" />
                  <Button size="icon" className="bg-brand-g5 hover:bg-brand-g7 rounded-lg shrink-0">
                    <Send size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Outbound & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-5 overflow-y-auto lg:h-full pr-1">
          
          {/* Outbound SMS Form */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-5 shadow-sm">
            <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">New Outbound SMS</h4>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Recipient Phone</label>
                <Input 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000" 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl h-10 text-[13px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Name</label>
                <Input 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Lead Name" 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl h-10 text-[13px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest">Message Context</label>
                <Textarea 
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  placeholder="Type your initial message context here..." 
                  className="bg-brand-g0/30 border-brand-bdr rounded-xl min-h-[80px] text-[13px] resize-none"
                />
              </div>

              <Button 
                onClick={handleSendOpeningText}
                disabled={isSending || !phone || !context}
                className="w-full bg-brand-g5 hover:bg-brand-g7 text-white rounded-full h-11 text-[11px] font-bold uppercase tracking-widest shadow-md transition-all active:scale-95"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "Send SMS"}
              </Button>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-6 shadow-sm">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Analytics</h4>
              <BarChart3 size={14} className="text-brand-t3" />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-3xl font-serif italic text-brand-g5">{conversations.length}</p>
                <p className="text-[9px] font-bold text-brand-t3 uppercase tracking-widest mt-1">Total Conversations</p>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Engagement Rate', value: 0 },
                  { label: 'Lead Quality', value: 0 }
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] text-brand-t2 font-medium">
                      <span>{item.label}</span>
                      <span className="font-bold">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-1 bg-brand-g0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Schedules Panel */}
          <div className="bg-white rounded-[24px] border border-brand-bdr p-6 space-y-4 shadow-sm">
             <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-brand-t3 uppercase tracking-widest">Follow-ups</h4>
              <Calendar size={14} className="text-brand-t3" />
            </div>
            <p className="text-[11px] text-brand-t3 text-center py-4 italic">No pending schedules</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgentChat;
