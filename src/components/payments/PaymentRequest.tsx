import { useState } from 'react';
import { useAccount } from 'wagmi';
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
import { QrCode, Copy, CheckCircle, FileText } from 'lucide-react';
import { TOKENS, TOKEN_INFO } from '@/lib/wagmi';
import { useToast } from '@/hooks/use-toast';

interface PaymentRequestData {
  id: string;
  recipient: string;
  amount: string;
  token: `0x${string}`;
  memo: string;
  createdAt: Date;
}

export function PaymentRequest() {
  const { address, isConnected } = useAccount();
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState<`0x${string}`>(TOKENS.AlphaUSD);
  const [memo, setMemo] = useState('');
  const [generatedRequest, setGeneratedRequest] = useState<PaymentRequestData | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!address) return;

    const request: PaymentRequestData = {
      id: `REQ-${Date.now().toString(36).toUpperCase()}`,
      recipient: address,
      amount,
      token: selectedToken,
      memo,
      createdAt: new Date(),
    };

    setGeneratedRequest(request);
  };

  const generatePaymentLink = () => {
    if (!generatedRequest) return '';
    
    const params = new URLSearchParams({
      to: generatedRequest.recipient,
      amount: generatedRequest.amount,
      token: generatedRequest.token,
      memo: generatedRequest.memo || generatedRequest.id,
    });

    return `${window.location.origin}/pay?${params.toString()}`;
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: 'Copied!',
      description: 'Payment link copied to clipboard',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setGeneratedRequest(null);
    setAmount('');
    setMemo('');
  };

  if (generatedRequest) {
    const paymentLink = generatePaymentLink();
    const tokenInfo = TOKEN_INFO[generatedRequest.token];

    return (
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <CheckCircle className="h-5 w-5" />
            Payment Request Created
          </CardTitle>
          <CardDescription>Request ID: {generatedRequest.id}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted/50 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="font-mono font-bold">
                {generatedRequest.amount} {tokenInfo?.symbol}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Recipient</span>
              <span className="font-mono text-sm">
                {generatedRequest.recipient.slice(0, 8)}...{generatedRequest.recipient.slice(-6)}
              </span>
            </div>
            {generatedRequest.memo && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Memo</span>
                <span className="text-sm">{generatedRequest.memo}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Payment Link</Label>
            <div className="flex gap-2">
              <Input value={paymentLink} readOnly className="font-mono text-xs" />
              <Button
                variant="outline"
                size="icon"
                onClick={() => copyToClipboard(paymentLink)}
              >
                {copied ? (
                  <CheckCircle className="h-4 w-4 text-success" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" disabled>
              <QrCode className="mr-2 h-4 w-4" />
              Show QR Code
            </Button>
            <Button onClick={handleReset} className="flex-1">
              Create New Request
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
          <FileText className="h-5 w-5 text-primary" />
          Create Payment Request
        </CardTitle>
        <CardDescription>
          Generate a payment request link or QR code
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="req-amount">Requested Amount</Label>
              <Input
                id="req-amount"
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
              <Label htmlFor="req-token">Token</Label>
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
            <Label htmlFor="req-memo">Reference / Memo (optional)</Label>
            <Textarea
              id="req-memo"
              placeholder="Invoice number, order ID, description..."
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              maxLength={32}
              rows={2}
            />
          </div>

          <Button
            type="submit"
            disabled={!isConnected || !amount}
            className="w-full gap-2"
            size="lg"
          >
            <FileText className="h-4 w-4" />
            Generate Payment Request
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
