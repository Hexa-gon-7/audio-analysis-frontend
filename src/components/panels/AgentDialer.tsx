"use client";

import React, { useState } from 'react';
import { Phone, User, Loader2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';

const AgentDialer: React.FC = () => {
  const db = useFirestore();
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isInitiating, setIsInitiating] = useState(false);

  const handleInitiateCall = async () => {
    if (!db || !name || !phone) return;
    
    setIsInitiating(true);
    try {
      // 1. Create document in Firestore
      const docRef = await addDoc(collection(db, 'calls'), {
        lead_name: name,
        phone_number: phone,
        status: 'initiated',
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
        duration: 0,
        events: [],
        transcript: []
      });

      // 2. Smoothly redirect to the live page
      router.push(`/live/${docRef.id}`);
    } catch (error) {
      console.error("Error initiating call:", error);
      setIsInitiating(false);
    }
  };

  const isFormValid = name.trim().length > 0 && phone.trim().length > 0;

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white border border-brand-bdr rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {/* Card Header */}
        <div className="px-6 pt-6 pb-2 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-brand-g0 flex items-center justify-center text-brand-g5">
            <Phone size={16} className="fill-current" />
          </div>
          <h3 className="font-sans font-bold text-[13px] uppercase tracking-wider text-brand-t1">
            Outbound Initiation
          </h3>
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-5">
          {/* Phone Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-t3 ml-1">
              Lead Phone (E.164)
            </label>
            <div className="relative group">
              <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-t3 transition-colors group-focus-within:text-brand-g5" />
              <Input 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1916300061813" 
                className="bg-brand-g0/30 border-brand-bdr focus:border-brand-g5 focus:ring-4 focus:ring-brand-g5/10 rounded-xl h-12 pl-10 text-[14px] font-medium transition-all placeholder:text-brand-t3/50"
              />
            </div>
          </div>
          
          {/* Name Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-t3 ml-1">
              Full Legal Name
            </label>
            <div className="relative group">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-t3 transition-colors group-focus-within:text-brand-g5" />
              <Input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dinesh" 
                className="bg-brand-g0/30 border-brand-bdr focus:border-brand-g5 focus:ring-4 focus:ring-brand-g5/10 rounded-xl h-12 pl-10 text-[14px] font-medium transition-all placeholder:text-brand-t3/50"
              />
            </div>
          </div>

          {/* Action Button */}
          <Button 
            onClick={handleInitiateCall}
            disabled={isInitiating || !isFormValid}
            className={cn(
              "w-full h-12 mt-4 rounded-xl font-bold text-[13px] uppercase tracking-widest transition-all duration-300",
              isFormValid 
                ? "bg-[#03624A] hover:bg-brand-g7 text-white shadow-[0_4px_14px_0_rgba(3,98,74,0.39)] hover:scale-[1.02] active:scale-[0.98]" 
                : "bg-brand-bdr text-brand-t3 cursor-not-allowed"
            )}
          >
            {isInitiating ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <div className="flex items-center gap-2">
                Begin AI Session
                <ArrowRight size={14} />
              </div>
            )}
          </Button>

          {/* Optional Info Badge (matching ref image style) */}
          {!isFormValid && (
            <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
              <div className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] font-bold">×</div>
              <p className="text-[11px] text-red-600 font-medium">Please enter valid contact details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentDialer;