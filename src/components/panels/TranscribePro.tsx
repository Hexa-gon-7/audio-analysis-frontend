import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, FileText, Calendar, AlignLeft, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const TranscribePro: React.FC = () => {
  const recentTranscripts = [
    { title: 'Project Discovery Call', date: 'Oct 28, 2023', words: '2,450 words', duration: '15:20' },
    { title: 'Client Feedback Session', date: 'Oct 26, 2023', words: '1,120 words', duration: '08:45' },
    { title: 'Weekly Sprint Sync', date: 'Oct 25, 2023', words: '4,890 words', duration: '32:10' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h3 className="text-3xl font-headline text-primary mb-2">Transcribe Pro</h3>
        <p className="text-muted-foreground">Transcribe and analyze call recordings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-border/50 bg-white shadow-sm lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <FileUp size={20} className="text-primary" />
              Upload Recording
            </CardTitle>
            <CardDescription>Convert audio files to searchable text</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-secondary rounded-xl py-12 px-6 flex flex-col items-center justify-center bg-secondary/10 hover:bg-secondary/20 transition-all cursor-pointer group text-center">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <FileUp size={20} />
              </div>
              <p className="font-bold text-sm text-primary mb-1">Click to upload recording</p>
              <p className="text-[10px] text-muted-foreground max-w-[180px]">Automated diarization and speaker labeling included</p>
            </div>
            <div className="mt-6 space-y-4">
              <div className="p-3 bg-secondary/20 rounded-lg flex items-center justify-between">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Language</span>
                <span className="text-xs text-muted-foreground font-medium">English (US)</span>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl shadow-md shadow-primary/20">Process File</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-white shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-primary flex items-center gap-2">
                <FileText size={20} className="text-primary" />
                Recent Transcripts
              </CardTitle>
              <CardDescription>Manage your generated transcriptions</CardDescription>
            </div>
            <div className="relative w-48">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search..." className="pl-9 h-9 text-xs rounded-lg border-secondary/50" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-secondary">
              {recentTranscripts.map((transcript, idx) => (
                <div key={idx} className="py-4 flex items-center justify-between hover:bg-secondary/10 transition-colors px-2 rounded-lg cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                      <AlignLeft size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-primary group-hover:text-primary transition-colors">{transcript.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                          <Calendar size={10} />
                          {transcript.date}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                          <FileText size={10} />
                          {transcript.words}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="border-secondary hover:bg-secondary text-primary font-bold text-[10px] uppercase h-8 rounded-lg px-4">Open</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TranscribePro;
