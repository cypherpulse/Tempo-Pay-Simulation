import { PaymentRequest } from '@/components/payments/PaymentRequest';
import { BalanceOverview } from '@/components/dashboard/BalanceOverview';

export default function RequestPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Request Payment</h1>
        <p className="text-muted-foreground">
          Create payment requests with shareable links
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PaymentRequest />
        <BalanceOverview />
      </div>
    </div>
  );
}
