import { FaucetCard } from '@/components/dashboard/FaucetCard';
import { BalanceOverview } from '@/components/dashboard/BalanceOverview';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TOKENS, TOKEN_INFO } from '@/lib/wagmi';
import { Info } from 'lucide-react';

export default function FaucetPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Testnet Faucet</h1>
        <p className="text-muted-foreground">
          Get free test stablecoins to experiment with payments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <FaucetCard />
          
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Available Test Tokens
              </CardTitle>
              <CardDescription>
                The faucet provides these test stablecoins:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(TOKENS).map(([key, address]) => {
                  const info = TOKEN_INFO[address];
                  return (
                    <div
                      key={address}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-4 w-4 rounded-full"
                          style={{ backgroundColor: info?.color }}
                        />
                        <div>
                          <p className="font-medium">{info?.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {address.slice(0, 10)}...{address.slice(-8)}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{info?.symbol}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <BalanceOverview />
      </div>
    </div>
  );
}
