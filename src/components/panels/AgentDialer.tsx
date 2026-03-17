import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, PhoneCall, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AgentDialer: React.FC = () => {
  const recentCalls = [
    { name: 'Sarah Jenkins', number: '+1 (555) 012-3456', duration: '4m 32s', status: 'Completed', date: 'Today, 10:45 AM' },
    { name: 'Michael Chen', number: '+1 (555) 098-7654', duration: '0m 45s', status: 'Failed', date: 'Yesterday, 2:15 PM' },
    { name: 'Alice Robertson', number: '+1 (555) 456-7890', duration: '12m 10s', status: 'Completed', date: 'Oct 24, 4:30 PM' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h3 className="text-3xl font-headline text-primary mb-2">Agent Dialer</h3>
        <p className="text-muted-foreground">Initiate AI-powered calls to your contacts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-border/50 bg-white shadow-sm lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <PhoneCall size={20} className="text-primary" />
              New Call
            </CardTitle>
            <CardDescription>Start an automated outreach session</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-primary uppercase tracking-wider">Phone Number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="+1 (000) 000-0000" className="pl-10 h-12 bg-secondary/10 border-none rounded-xl" />
              </div>
            </div>
            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl flex items-center gap-2 shadow-md shadow-primary/20 transition-all active:scale-95">
              <PhoneCall size={18} />
              Start Call
            </Button>
            <p className="text-[10px] text-center text-muted-foreground italic">Powered by D360 Voice Engine</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-white shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-primary flex items-center gap-2">
                <Clock size={20} className="text-primary" />
                Recent Calls
              </CardTitle>
              <CardDescription>History of AI-agent interactions</CardDescription>
            </div>
            <Button variant="ghost" className="text-primary hover:bg-secondary text-xs font-bold">VIEW ALL</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCalls.map((call, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors group cursor-pointer border border-transparent hover:border-primary/10">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      call.status === 'Completed' ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                    )}>
                      {call.status === 'Completed' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                    </div>
                    <div>
                      <p className="font-bold text-primary">{call.name}</p>
                      <p className="text-xs text-muted-foreground">{call.number}</p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{call.duration}</span>
                      <Badge className={cn(
                        "text-[9px] font-bold uppercase tracking-wider",
                        call.status === 'Completed' ? "bg-primary text-white" : "bg-destructive text-white"
                      )}>
                        {call.status}
                      </Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">{call.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default AgentDialer;
