import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits, stringToHex, pad, isAddress } from 'viem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Send, Loader2, CheckCircle, ExternalLink } from 'lucide-react';
import { TOKENS, TOKEN_INFO, EXPLORER_URL } from '@/lib/wagmi';
import { useToast } from '@/hooks/use-toast';

const erc20Abi = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'transferWithMemo',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
      { name: 'memo', type: 'bytes32' },
    ],
    outputs: [],
  },
] as const;

export function SendPayment() {
  const { isConnected } = useAccount();
  const { toast } = useToast();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState<`0x${string}`>(TOKENS.AlphaUSD);
  const [memo, setMemo] = useState('');

  const { writeContract, data: hash, isPending, reset } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAddress(recipient)) {
      toast({
        title: 'Invalid Address',
        description: 'Please enter a valid Ethereum address',
        variant: 'destructive',
      });
      return;
    }

    const parsedAmount = parseUnits(amount, 6);

    if (memo.trim()) {
      const memoBytes = pad(stringToHex(memo.slice(0, 32)), { size: 32 });
      writeContract({
        address: selectedToken,
        abi: erc20Abi,
        functionName: 'transferWithMemo',
        args: [recipient as `0x${string}`, parsedAmount, memoBytes],
      } as any);
    } else {
      writeContract({
        address: selectedToken,
        abi: erc20Abi,
        functionName: 'transfer',
        args: [recipient as `0x${string}`, parsedAmount],
      } as any);
    }
  };

  const handleReset = () => {
    reset();
    setRecipient('');
    setAmount('');
    setMemo('');
  };

  if (isSuccess && hash) {
    return (
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-success">
            <CheckCircle className="h-5 w-5" />
            Payment Sent!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted/50 p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Transaction Hash</p>
            <p className="font-mono text-sm break-all">{hash}</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1">
              <a
                href={`${EXPLORER_URL}/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View on Explorer
              </a>
            </Button>
            <Button onClick={handleReset} className="flex-1">
              Send Another
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-5 w-5 text-primary" />
          Send Payment
        </CardTitle>
        <CardDescription>
          Transfer stablecoins to any address with optional memo
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Address</Label>
            <Input
              id="recipient"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="token">Token</Label>
              <Select value={selectedToken} onValueChange={(v) => setSelectedToken(v as `0x${string}`)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TOKENS).map(([key, address]) => (
                    <SelectItem key={address} value={address}>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: TOKEN_INFO[address]?.color }}
                        />
                        {TOKEN_INFO[address]?.symbol}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="memo">Memo (optional)</Label>
            <Textarea
              id="memo"
              placeholder="Invoice ID, order number, or note..."
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              maxLength={32}
              rows={2}
            />
            <p className="text-xs text-muted-foreground">{memo.length}/32 characters</p>
          </div>

          <Button
            type="submit"
            disabled={!isConnected || isPending || isConfirming || !recipient || !amount}
            className="w-full gap-2"
            size="lg"
          >
            {isPending || isConfirming ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {isPending ? 'Confirm in Wallet...' : 'Processing...'}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Payment
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
