import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getTransactions } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export function TransactionHistory() {
  const transactions = getTransactions();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Failed':
        return 'destructive';
      default:
        return 'outline';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch(status) {
        case 'Completed': return 'bg-green-500';
        case 'Pending': return 'bg-yellow-500';
        case 'Failed': return 'bg-red-500';
        default: return 'bg-gray-500';
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>A list of the most recent transactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.hash} className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                   <div className={cn("w-2 h-2 rounded-full", getStatusColor(tx.status))}></div>
                    <div className="truncate">
                        <p className="text-sm font-medium truncate font-code">{tx.hash}</p>
                        <p className="text-xs text-muted-foreground">
                            {new Date(tx.timestamp).toLocaleString()}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm font-semibold">{tx.amount.toFixed(4)} BTC</p>
                    <Badge variant={getStatusVariant(tx.status)} className="mt-1 text-xs">{tx.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
