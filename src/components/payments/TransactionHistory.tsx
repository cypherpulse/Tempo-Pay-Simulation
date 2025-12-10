import { useAccount } from 'wagmi';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, ExternalLink, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';
import { EXPLORER_URL, TOKEN_INFO } from '@/lib/wagmi';
import { useState, useEffect } from 'react';

interface Transaction {
  hash: string;
  type: 'sent' | 'received';
  amount: string;
  token: `0x${string}`;
  from: string;
  to: string;
  memo?: string;
  timestamp: Date;
}

// Mock transaction data for demo - in production, this would come from indexer/events
const mockTransactions: Transaction[] = [
  {
    hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    type: 'sent',
    amount: '100.00',
    token: '0x20c0000000000000000000000000000000000001',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEbb',
    to: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
    memo: 'INV-2024-001',
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    type: 'received',
    amount: '250.50',
    token: '0x20c0000000000000000000000000000000000002',
    from: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEbb',
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    hash: '0xdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abc',
    type: 'sent',
    amount: '50.00',
    token: '0x20c0000000000000000000000000000000000003',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEbb',
    to: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
    memo: 'Payment for services',
    timestamp: new Date(Date.now() - 86400000),
  },
];

export function TransactionHistory() {
  const { isConnected } = useAccount();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<'all' | 'sent' | 'received'>('all');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isConnected) {
      // In production, fetch real transactions from indexer
      setTransactions(mockTransactions);
    }
  }, [isConnected]);

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  if (!isConnected) {
    return (
      <Card className="glass-card">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <History className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">Connect your wallet to view transaction history</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Transaction History
            </CardTitle>
            <CardDescription>Recent payments and transfers</CardDescription>
          </div>
          <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        <div className="flex gap-2 mt-4">
          {(['all', 'sent', 'received'] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          {filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <History className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">No transactions found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTransactions.map((tx) => {
                const tokenInfo = TOKEN_INFO[tx.token as keyof typeof TOKEN_INFO];
                const isSent = tx.type === 'sent';

                return (
                  <div
                    key={tx.hash}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-full ${
                          isSent ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'
                        }`}
                      >
                        {isSent ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownLeft className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {isSent ? 'Sent' : 'Received'}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            <div
                              className="h-1.5 w-1.5 rounded-full mr-1"
                              style={{ backgroundColor: tokenInfo?.color }}
                            />
                            {tokenInfo?.symbol}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>
                            {isSent ? 'To: ' : 'From: '}
                            <span className="font-mono">
                              {(isSent ? tx.to : tx.from).slice(0, 6)}...
                              {(isSent ? tx.to : tx.from).slice(-4)}
                            </span>
                          </span>
                          {tx.memo && (
                            <>
                              <span>•</span>
                              <span>{tx.memo}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono font-medium ${isSent ? 'text-destructive' : 'text-success'}`}>
                        {isSent ? '-' : '+'}${tx.amount}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span>{formatTime(tx.timestamp)}</span>
                        <a
                          href={`${EXPLORER_URL}/tx/${tx.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
