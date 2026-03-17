"use client";

import React, { useState, useEffect } from 'react';
import { Mic, Upload, Search, Activity, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const SentimentLab: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file.name);
  };

  return (
    <div className="space-y-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-t3">Choose input method</p>

      {/* Record Card */}
      <div 
        onClick={() => setIsRecording(!isRecording)}
        className={cn(
          "relative bg-white border rounded-[20px] py-11 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer group",
          isRecording ? "border-brand-g3 bg-brand-g0" : "border-brand-bdr hover:border-brand-g3 hover:bg-brand-g0"
        )}
      >
        <div className="relative flex items-center justify-center mb-6">
          <div className={cn(
            "w-[100px] h-[100px] rounded-full border-2 flex items-center justify-center transition-all duration-300",
            isRecording ? "border-red-300 scale-95" : "border-brand-g1 group-hover:scale-[1.08]"
          )}>
            <div className={cn(
              "w-[72px] h-[72px] rounded-full flex items-center justify-center transition-colors",
              isRecording ? "bg-destructive animate-recording-pulse" : "bg-brand-g5"
            )}>
              <Mic className="text-white" size={32} />
            </div>
          </div>
          
          {isRecording && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] border border-red-200 rounded-full animate-pulse opacity-40"></div>
          )}
        </div>

        <div className="text-center space-y-1">
          <h3 className="text-base font-semibold text-brand-t1">
            {isRecording ? `Recording ${formatTime(seconds)} — tap to stop` : "Record voice"}
          </h3>
          {!isRecording && (
            <p className="text-[12.5px] text-brand-t3">
              Click to start recording your voice for real-time analysis
            </p>
          )}
        </div>

        {isRecording ? (
          <div className="flex items-end gap-1 h-6 mt-6">
            {[...Array(7)].map((_, i) => (
              <div 
                key={i} 
                className="w-[3px] bg-destructive rounded-full animate-wave"
                style={{ animationDelay: `${i * 0.1}s`, height: '12px' }}
              />
            ))}
          </div>
        ) : (
          <div className="flex gap-2 mt-6">
            {['Sentiment detection', 'Tone analysis', 'Live transcription'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-white border border-brand-bdr rounded-full text-[10px] font-medium text-brand-t2">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Upload Card */}
      <div 
        className="bg-white border-2 border-dashed border-brand-bdr2 rounded-[20px] p-8 flex items-center gap-5 transition-all hover:border-brand-g3 hover:bg-brand-g0 group cursor-pointer relative"
      >
        <input 
          type="file" 
          accept=".wav,.mp3,.m4a" 
          onChange={handleFileUpload}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div className="w-[52px] h-[52px] bg-[#F0EDE8] rounded-xl flex items-center justify-center shrink-0 group-hover:bg-brand-g1 transition-colors">
          <Upload className="text-brand-g5" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-brand-t1">
            {uploadedFile || "Upload audio file"}
          </h3>
          <p className="text-[12.5px] text-brand-t3 mt-0.5">Drag & drop or click to browse your device</p>
        </div>
        <div className="flex gap-2">
          {['WAV', 'MP3', 'M4A'].map(ext => (
            <span key={ext} className="px-2 py-0.5 bg-brand-g0 rounded-md text-[9px] font-bold text-brand-g5">
              {ext}
            </span>
          ))}
        </div>
      </div>

      <Button 
        onClick={() => setShowResults(true)}
        className="w-full h-[54px] bg-brand-g5 hover:bg-brand-g7 text-white font-semibold text-sm rounded-[14px] shadow-sm hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
      >
        <Search size={18} />
        Run sentiment analysis
      </Button>

      {/* Results Section */}
      {showResults && (
        <div className="bg-white border border-brand-bdr rounded-[18px] p-[22px] space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Sentiment', value: 'Positive' },
              { label: 'Confidence', value: '87%' },
              { label: 'Tone', value: 'Calm' }
            ].map((metric) => (
              <div key={metric.label} className="bg-brand-g0 rounded-xl p-4 flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-t3 mb-1">
                  {metric.label}
                </span>
                <span className="font-serif italic text-2xl text-brand-g5">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[#F7F5F1] rounded-xl p-5 border border-brand-bdr/40">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={14} className="text-brand-t3" />
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-t3">Transcript</span>
            </div>
            <p className="text-[13px] leading-[1.7] text-brand-t2">
              "The customer called to inquire about the new D360 Voice Agent API. They expressed interest in the real-time sentiment analysis features and were particularly impressed by the low latency of the transcription engine. The overall tone was very inquisitive and positive, indicating a high likelihood of conversion."
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SentimentLab;
