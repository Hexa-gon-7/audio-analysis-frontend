"use client";

import React, { useState } from 'react';
import { Phone, User, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, addDoc, serverTimestamp, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useCollection } from '@/firebase';
import { useRouter } from 'next/navigation';
import { simulateCallProgress } from '@/lib/call-simulator';

const AgentDialer: React.FC = () => {
  const db = useFirestore();
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isInitiating, setIsInitiating] = useState(false);

  const callsQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'calls'), orderBy('created_at', 'desc'), limit(5));
  }, [db]);

  const { data: recentCalls } = useCollection(callsQuery);

  const handleInitiateCall = async () => {
    if (!db || !name || !phone) return;
    
    setIsInitiating(true);
    try {
      const docRef = await addDoc(collection(db, 'calls'), {
        lead_name: name,
        phone_number: phone,
        status: 'initiated',
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
        duration: 0,
        events: [{
          type: 'initiated',
          message: 'Call sequence triggered from dashboard.',
          timestamp: new Date().toISOString()
        }],
        transcript: []
      });

      // Simulation start
      simulateCallProgress(db, docRef.id);
      
      // Redirect to live page
      router.push(`/live/${docRef.id}`);
    } catch (error) {
      console.error("Error initiating call:", error);
    } finally {
      setIsInitiating(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-t3">Outbound calling</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: New Call */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px] flex flex-col shadow-sm">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">New call</h3>
          
          <div className="space-y-4 flex-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-t3 ml-1">Contact Name</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-t3" />
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name" 
                  className="bg-background/50 border-brand-bdr focus:border-brand-g3 focus:ring-0 rounded-xl h-11 pl-9 text-sm"
                />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-t3 ml-1">Phone Number</label>
              <div className="relative">
                <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-t3" />
                <Input 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (000) 000-0000" 
                  className="bg-background/50 border-brand-bdr focus:border-brand-g3 focus:ring-0 rounded-xl h-11 pl-9 text-sm"
                />
              </div>
            </div>
          </div>

          <Button 
            onClick={handleInitiateCall}
            disabled={isInitiating || !name || !phone}
            className="w-full mt-8 h-12 bg-brand-g5 hover:bg-brand-g7 text-white font-semibold rounded-[12px] flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            {isInitiating ? <Loader2 className="animate-spin" size={18} /> : <Phone size={18} />}
            Initiate Call
          </Button>
        </div>

        {/* Right: Recent Calls */}
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px] shadow-sm">
          <h3 className="font-serif italic text-xl text-brand-t1 mb-6">Recent calls</h3>
          
          <div className="space-y-2">
            {!recentCalls?.length && (
              <p className="text-center py-10 text-brand-t3 text-xs italic">No calls yet</p>
            )}
            {recentCalls?.map((call: any) => (
              <div 
                key={call.id} 
                onClick={() => router.push(`/live/${call.id}`)}
                className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-brand-g1 hover:bg-brand-g0 transition-all cursor-pointer group"
              >
                <div className="w-[34px] h-[34px] bg-brand-g0 border border-brand-g1 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-bold text-brand-g5 uppercase">
                    {call.lead_name?.charAt(0) || 'L'}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold text-brand-t1 truncate">{call.lead_name}</p>
                  <p className="text-[11px] text-brand-t3 truncate">{call.phone_number}</p>
                </div>
                
                <div className="text-right shrink-0">
                  <div className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold capitalize",
                    call.status === 'completed' ? "bg-brand-g0 text-brand-g7" : "bg-orange-50 text-orange-600"
                  )}>
                    {call.status === 'completed' ? <CheckCircle2 size={8} /> : <Loader2 size={8} className="animate-spin" />}
                    {call.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDialer;
