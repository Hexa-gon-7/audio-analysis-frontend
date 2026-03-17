"use client";

import React, { useState } from 'react';
import { 
  Phone, 
  User, 
  Loader2, 
  ArrowRight, 
  CheckCircle2, 
  ClipboardList, 
  Home, 
  BarChart3,
  AlertCircle
} from 'lucide-react';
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
      router.push(`/live/${docRef.id}`);
    } catch (error) {
      console.error("Error initiating call:", error);
      setIsInitiating(false);
    }
  };

  const properties = [
    {
      type: 'SINGLE FAMILY',
      location: 'Newark, New Jersey',
      price: '$450,000',
      specs: '3 bed • 2 bath • 2200 sqft',
      features: ['3 Bedrooms', '2 Bathrooms', 'Large Backyard', 'School District 1'],
      badgeColor: 'bg-[#1C2B24]'
    },
    {
      type: 'CONDO',
      location: 'New York City, New York',
      price: '$325,000',
      specs: '2 bed • 1 bath • 1100 sqft',
      features: ['2 Bedrooms', '1 Bathroom', 'Pool Access', 'Near Subway'],
      badgeColor: 'bg-[#03624A]'
    },
    {
      type: 'TOWNHOUSE',
      location: 'Philadelphia, Pennsylvania',
      price: '$380,000',
      specs: '3 bed • 2.5 bath • 1800 sqft',
      features: ['3 Bedrooms', '2.5 Bathrooms', 'Garage', 'Modern Kitchen'],
      badgeColor: 'bg-[#002E1E]'
    },
    {
      type: 'MULTI FAMILY',
      location: 'Boston, Massachusetts',
      price: '$650,000',
      specs: '4 bed • 3 bath • 2800 sqft',
      features: ['4 Bedrooms', '3 Bathrooms', 'Duplex', 'Income Potential', 'Renovated 2023'],
      badgeColor: 'bg-[#1C2B24]'
    }
  ];

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-12">
      {/* Header Section from Image */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-[#03624A] text-4xl font-serif italic leading-tight">PCG Voice Intelligence</h1>
          <p className="text-[#03624A] text-[10px] font-bold tracking-[0.2em] mt-1 opacity-80 uppercase">
            ADVANCED AI CONTROL CONSOLE
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E8E4DE] rounded-full">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
          <span className="text-[10px] font-semibold text-[#8BA399]">Service Unreachable</span>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'CONCURRENT TRACKS', value: '0', sub: 'Calls' },
          { label: 'TOTAL PROCESSED', value: '0', sub: 'Leads' },
          { label: 'UPTIME METRIC', value: '0', sub: 'Seconds' }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm">
            <h4 className="text-[10px] font-bold text-[#3A9E78] tracking-wider mb-4 uppercase">{stat.label}</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-serif italic text-[#1C2B24]">{stat.value}</span>
              <span className="text-[14px] text-[#8BA399] font-medium">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Dialer + Registry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Outbound Initiation Card */}
        <div className="lg:col-span-4 bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm flex flex-col relative">
          <div className="flex items-center gap-2 mb-6">
            <Phone size={16} className="text-[#DC2626] fill-[#DC2626]" />
            <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Outbound Initiation</h3>
          </div>

          <div className="space-y-5 flex-1">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#3A9E78] uppercase tracking-widest">LEAD PHONE (E.164)</label>
              <Input 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+916300061813"
                className="h-11 border-[#E8E4DE] focus:ring-[#03624A] rounded-lg text-sm bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#3A9E78] uppercase tracking-widest">FULL LEGAL NAME</label>
              <Input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="dinesh"
                className="h-11 border-[#E8E4DE] focus:ring-[#03624A] rounded-lg text-sm bg-white"
              />
            </div>

            <Button 
              onClick={handleInitiateCall}
              disabled={isInitiating || !name || !phone}
              className="w-full h-11 bg-[#002E1E] hover:bg-[#1C2B24] text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-all"
            >
              {isInitiating ? <Loader2 className="animate-spin" size={18} /> : "Begin AI Session"}
            </Button>

            <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-sm flex items-center justify-center">
                <span className="text-white text-[10px]">✕</span>
              </div>
              <p className="text-[10px] text-red-600 font-medium">Local network timeout occurred.</p>
            </div>
          </div>
        </div>

        {/* Recent Call Registry Card */}
        <div className="lg:col-span-8 bg-white border border-[#E8E4DE] rounded-[18px] p-6 shadow-sm flex flex-col min-h-[400px] relative">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={16} className="text-[#03624A]" />
            <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Recent Call Registry</h3>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="opacity-40 space-y-4">
              <div className="w-12 h-12 bg-[#F0EDE8] rounded-xl mx-auto flex items-center justify-center">
                <ClipboardList className="text-[#8BA399]" />
              </div>
              <p className="text-[12px] text-[#8BA399] max-w-[200px] leading-relaxed">
                No active or historical records found in current session.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call Summary Section */}
      <div className="bg-white border border-[#E8E4DE] rounded-[18px] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-8">
          <CheckCircle2 size={16} className="text-[#3A9E78]" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Call Summary</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-sm font-medium text-[#3A9E78] opacity-70 italic font-serif">
            Complete a call to see the summary here.
          </p>
        </div>
      </div>

      {/* Scheduled Advisor Calls Section */}
      <div className="bg-white border border-[#E8E4DE] rounded-[18px] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-8">
          <ClipboardList size={16} className="text-red-400" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Scheduled Advisor Calls</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-sm font-medium text-[#3A9E78] opacity-70 italic font-serif">
            Complete a call to schedule a followup.
          </p>
        </div>
      </div>

      {/* Property Inventory Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Home size={18} className="text-[#DC2626]" />
          <h3 className="text-sm font-bold text-[#1C2B24] uppercase tracking-wide">Available Property Inventory</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((prop, i) => (
            <div key={i} className="bg-white border border-[#E8E4DE] rounded-[18px] p-5 shadow-sm space-y-4">
              <div className={cn("inline-block px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase", prop.badgeColor)}>
                {prop.type}
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-[#1C2B24]">{prop.location}</h4>
                <p className="text-xl font-serif italic text-[#03624A] mt-1">{prop.price}</p>
                <p className="text-[10px] text-[#8BA399] font-medium mt-1">{prop.specs}</p>
              </div>
              <ul className="space-y-1 pt-2 border-t border-[#E8E4DE]">
                {prop.features.map((feature, j) => (
                  <li key={j} className="text-[10px] text-[#4A6155] flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-[#3A9E78] rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentDialer;