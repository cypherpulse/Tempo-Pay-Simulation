import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplets, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function FaucetCard() {
  const { address, isConnected } = useAccount();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [lastSuccess, setLastSuccess] = useState<Date | null>(null);

  const requestFunds = async () => {
    if (!address) return;

    setIsLoading(true);
    try {
      const response = await fetch('https://rpc.testnet.tempo.xyz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'tempo_fundAddress',
          params: [address],
          id: 1,
        }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message || 'Failed to request funds');
      }

      setLastSuccess(new Date());
      toast({
        title: 'Funds Received!',
        description: 'Test stablecoins have been added to your wallet.',
      });
    } catch (error) {
      console.error('Faucet error:', error);
      toast({
        title: 'Faucet Error',
        description: error instanceof Error ? error.message : 'Failed to request test funds',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-primary" />
          Testnet Faucet
        </CardTitle>
        <CardDescription>
          Get free test stablecoins (pathUSD, AlphaUSD, BetaUSD, ThetaUSD)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={requestFunds}
          disabled={!isConnected || isLoading}
          className="w-full gap-2"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Requesting Funds...
            </>
          ) : (
            <>
              <Droplets className="h-4 w-4" />
              Add Test Funds
            </>
          )}
        </Button>

        {lastSuccess && (
          <div className="flex items-center gap-2 text-sm text-success">
            <CheckCircle className="h-4 w-4" />
            Last funded: {lastSuccess.toLocaleTimeString()}
          </div>
        )}

        {!isConnected && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <AlertCircle className="h-4 w-4" />
            Connect wallet to use faucet
          </div>
        )}
      </CardContent>
    </Card>
  );
}
