import { useAccount, useReadContract } from 'wagmi';
import { TOKENS, TOKEN_INFO } from '@/lib/wagmi';
import { BalanceCard } from './BalanceCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatUnits } from 'viem';
import { Coins } from 'lucide-react';

const erc20Abi = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
] as const;

function useTokenBalance(token: `0x${string}`, address: `0x${string}` | undefined) {
  return useReadContract({
    address: token,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address, refetchInterval: 5000 },
  });
}

export function BalanceOverview() {
  const { address, isConnected } = useAccount();

  const pathUSD = useTokenBalance(TOKENS.pathUSD, address);
  const alphaUSD = useTokenBalance(TOKENS.AlphaUSD, address);
  const betaUSD = useTokenBalance(TOKENS.BetaUSD, address);
  const thetaUSD = useTokenBalance(TOKENS.ThetaUSD, address);

  const balances: Record<string, { data: bigint | undefined; isLoading: boolean }> = {
    [TOKENS.pathUSD]: { data: pathUSD.data as bigint | undefined, isLoading: pathUSD.isLoading },
    [TOKENS.AlphaUSD]: { data: alphaUSD.data as bigint | undefined, isLoading: alphaUSD.isLoading },
    [TOKENS.BetaUSD]: { data: betaUSD.data as bigint | undefined, isLoading: betaUSD.isLoading },
    [TOKENS.ThetaUSD]: { data: thetaUSD.data as bigint | undefined, isLoading: thetaUSD.isLoading },
  };

  const totalBalance = Object.values(balances).reduce((sum, { data }) => {
    if (data) return sum + parseFloat(formatUnits(data, 6));
    return sum;
  }, 0);

  if (!isConnected) {
    return (
      <Card className="glass-card">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Coins className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">Connect your wallet to view balances</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="glass-card glow-primary">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold font-mono">
              ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="text-sm text-muted-foreground">USD</span>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(TOKENS).map(([, token]) => (
          <BalanceCard
            key={token}
            token={token}
            balance={balances[token]?.data}
            isLoading={balances[token]?.isLoading ?? true}
          />
        ))}
      </div>
    </div>
  );
}
