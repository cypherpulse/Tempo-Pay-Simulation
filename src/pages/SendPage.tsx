import { SendPayment } from '@/components/payments/SendPayment';
import { BalanceOverview } from '@/components/dashboard/BalanceOverview';

export default function SendPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Send Payment</h1>
        <p className="text-muted-foreground">
          Transfer stablecoins to any address on Tempo testnet
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SendPayment />
        <BalanceOverview />
      </div>
    </div>
  );
}
