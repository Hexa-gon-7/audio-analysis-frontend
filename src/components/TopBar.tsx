import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck } from 'lucide-react';

interface TopBarProps {
  sectionName: string;
}

const TopBar: React.FC<TopBarProps> = ({ sectionName }) => {
  return (
    <header className="h-20 flex items-center justify-between px-8 bg-transparent">
      <h2 className="text-xl font-headline text-primary-foreground/90 font-medium">
        {sectionName}
      </h2>
      <div className="flex items-center gap-4">
        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1 flex items-center gap-2 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-[10px] font-bold tracking-wider uppercase">System Online</span>
        </Badge>
        <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
          <ShieldCheck size={20} />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
