import { UtxoChart } from '@/components/economics/utxo-chart';
import { FeeChart } from '@/components/economics/fee-chart';

export default function EconomicsPage() {
  return (
    <div className="space-y-8">
      <UtxoChart />
      <FeeChart />
    </div>
  );
}
