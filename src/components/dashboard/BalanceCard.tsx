import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TOKEN_INFO } from '@/lib/wagmi';
import { formatUnits } from 'viem';
import { cn } from '@/lib/utils';

interface BalanceCardProps {
  token: `0x${string}`;
  balance: bigint | undefined;
  isLoading: boolean;
  className?: string;
}

export function BalanceCard({ token, balance, isLoading, className }: BalanceCardProps) {
  const tokenInfo = TOKEN_INFO[token as keyof typeof TOKEN_INFO];
  
  if (!tokenInfo) return null;

  const formattedBalance = balance ? formatUnits(balance, 6) : '0';
  const displayBalance = parseFloat(formattedBalance).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Card className={cn("glass-card overflow-hidden transition-all hover:shadow-lg", className)}>
      <div 
        className="h-1 w-full" 
        style={{ backgroundColor: tokenInfo.color }}
      />
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <div 
            className="h-3 w-3 rounded-full" 
            style={{ backgroundColor: tokenInfo.color }}
          />
          {tokenInfo.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono">{displayBalance}</span>
            <span className="text-sm text-muted-foreground">{tokenInfo.symbol}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
