import { BalanceOverview } from '@/components/dashboard/BalanceOverview';
import { FaucetCard } from '@/components/dashboard/FaucetCard';
import { SendPayment } from '@/components/payments/SendPayment';
import { TransactionHistory } from '@/components/payments/TransactionHistory';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your Tempo testnet stablecoin payments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <BalanceOverview />
          <TransactionHistory />
        </div>
        
        <div className="space-y-6">
          <FaucetCard />
          <SendPayment />
        </div>
      </div>
    </div>
  );
}
