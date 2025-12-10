import { TransactionHistory } from '@/components/payments/TransactionHistory';

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Transaction History</h1>
        <p className="text-muted-foreground">
          View all your sent and received payments
        </p>
      </div>

      <TransactionHistory />
    </div>
  );
}
