"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Upload, Activity, TrendingUp, Hash } from 'lucide-react';
import { cn } from '@/lib/utils';

const SentimentLab: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h3 className="text-3xl font-headline text-primary mb-2">Sentiment Lab</h3>
        <p className="text-muted-foreground">Record or upload voice to analyze sentiment in real-time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border/50 bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Mic size={20} className="text-primary" />
              Record Voice
            </CardTitle>
            <CardDescription>Capture live audio for instant processing</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "relative group flex items-center justify-center w-32 h-32 rounded-full transition-all duration-300",
                isRecording 
                  ? "bg-destructive shadow-lg shadow-destructive/20" 
                  : "bg-primary shadow-lg shadow-primary/20 hover:scale-105"
              )}
            >
              <Mic size={48} className="text-white" />
              {isRecording && (
                <span className="absolute inset-0 rounded-full border-4 border-destructive animate-ping opacity-25"></span>
              )}
            </button>
            <p className={cn(
              "mt-6 font-medium text-sm",
              isRecording ? "text-destructive animate-pulse" : "text-primary"
            )}>
              {isRecording ? "Listening..." : "Click to start recording"}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Upload size={20} className="text-primary" />
              Upload Audio
            </CardTitle>
            <CardDescription>Analyze pre-recorded conversation files</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-secondary rounded-xl py-16 px-8 flex flex-col items-center justify-center bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <p className="font-bold text-primary mb-1">Drag & drop or click to browse</p>
              <p className="text-xs text-muted-foreground">.wav, .mp3, .m4a supported</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-border/50 bg-white shadow-sm col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-primary text-lg flex items-center gap-2">
              <Activity size={18} />
              Live Sentiment Wave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 w-full flex items-end justify-between gap-1 pb-4">
              {[...Array(40)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-full bg-primary/20 rounded-t-sm transition-all duration-500"
                  style={{ 
                    height: `${Math.random() * 80 + 10}%`,
                    opacity: isRecording ? 1 : 0.4
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Positive</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent"></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Neutral</span>
                </div>
              </div>
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Real-time Analysis Active</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-primary text-lg flex items-center gap-2">
              <TrendingUp size={18} />
              Key Indicators
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-secondary text-primary"><TrendingUp size={16} /></div>
                <span className="text-sm font-medium">Overall Tone</span>
              </div>
              <span className="text-sm font-bold text-primary">Positive (0.84)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-secondary text-primary"><Activity size={16} /></div>
                <span className="text-sm font-medium">Confidence</span>
              </div>
              <span className="text-sm font-bold text-primary">High</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-secondary text-primary"><Hash size={16} /></div>
                <span className="text-sm font-medium">Keywords</span>
              </div>
              <div className="flex gap-1">
                <span className="px-2 py-0.5 rounded bg-accent/20 text-accent font-bold text-[10px]">SUCCESS</span>
                <span className="px-2 py-0.5 rounded bg-accent/20 text-accent font-bold text-[10px]">FAST</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SentimentLab;
