import { UtxoChart } from '@/components/economics/utxo-chart';
import { FeeChart } from '@/components/economics/fee-chart';
import { AuthGuard } from '@/components/auth/auth-guard';

export default function EconomicsPage() {
  return (
    <AuthGuard>
      <div className="space-y-8">
        <UtxoChart />
        <FeeChart />
      </div>
    </AuthGuard>
  );
}
