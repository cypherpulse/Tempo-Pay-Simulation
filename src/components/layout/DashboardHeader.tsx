import { ConnectButton } from '@/components/wallet/ConnectButton';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-6" />
      
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="gap-1.5 text-xs font-normal">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          Testnet
        </Badge>
      </div>

      <div className="flex-1" />

      <ConnectButton />
    </header>
  );
}
