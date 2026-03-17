"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, User, MessageSquare, Loader2, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, addDoc, query, orderBy, limit, serverTimestamp } from 'firebase/firestore';
import { useFirestore, useCollection } from '@/firebase';

const AgentChat: React.FC = () => {
  const db = useFirestore();
  const [newMessage, setNewMessage] = useState('');
  const [phone, setPhone] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const messagesQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'messages'), orderBy('created_at', 'asc'), limit(50));
  }, [db]);

  const { data: messages, loading } = useCollection(messagesQuery);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !newMessage || !phone) return;

    addDoc(collection(db, 'messages'), {
      phone_number: phone,
      message: newMessage,
      sender: 'agent',
      created_at: serverTimestamp()
    });
    setNewMessage('');
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-180px)]">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-t3">SMS / Chat Panel</p>
        <div className="flex items-center gap-2">
           <Phone size={12} className="text-brand-t3" />
           <Input 
             value={phone}
             onChange={(e) => setPhone(e.target.value)}
             placeholder="Recipient Phone"
             className="h-8 w-40 text-[11px] bg-white rounded-lg border-brand-bdr"
           />
        </div>
      </div>
      
      <div className="flex-1 bg-white border border-brand-bdr rounded-[18px] flex flex-col overflow-hidden shadow-sm">
        {/* Chat Header */}
        <div className="p-4 border-b border-brand-bdr bg-brand-g0/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-g5 rounded-lg flex items-center justify-center">
              <MessageSquare className="text-white" size={16} />
            </div>
            <h3 className="font-serif italic text-lg text-brand-t1">Outbound Messenger</h3>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-brand-g1/50 text-brand-g5 text-[9px] font-bold">
            Real-time Encryption Active
          </div>
        </div>

        {/* Messages Body */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 bg-background/30"
        >
          {loading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="animate-spin text-brand-g3" />
            </div>
          )}
          
          {!loading && messages?.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-brand-t3 opacity-50 space-y-2">
              <MessageSquare size={32} />
              <p className="text-xs">No messages yet. Start a conversation.</p>
            </div>
          )}

          {messages?.map((msg: any) => (
            <div 
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[80%]",
                msg.sender === 'agent' ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "px-4 py-2.5 rounded-2xl text-[13px] shadow-sm",
                msg.sender === 'agent' 
                  ? "bg-brand-g5 text-white rounded-tr-none" 
                  : "bg-white text-brand-t1 border border-brand-bdr rounded-tl-none"
              )}>
                {msg.message}
              </div>
              <span className="text-[9px] text-brand-t3 mt-1 px-1">
                {msg.phone_number} • {msg.created_at ? new Date(msg.created_at?.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
              </span>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-brand-bdr bg-white">
          <div className="flex gap-2">
            <Input 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type an outbound message..."
              className="flex-1 border-brand-bdr focus:border-brand-g5 focus:ring-0 rounded-xl"
            />
            <Button 
              type="submit"
              disabled={!newMessage || !phone}
              className="bg-brand-g5 hover:bg-brand-g7 text-white rounded-xl aspect-square p-0 w-11 h-10"
            >
              <Send size={18} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AgentChat;
