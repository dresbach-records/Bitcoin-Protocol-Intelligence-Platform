import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getProtocolEvents } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export function ProtocolEvents() {
  const events = getProtocolEvents();

  const getSeverityIcon = (severity: string) => {
    const baseClasses = "size-4";
    switch (severity) {
      case 'critical':
        return <ShieldAlert className={cn(baseClasses, "text-red-500")} />;
      case 'high':
        return <AlertTriangle className={cn(baseClasses, "text-orange-500")} />;
      case 'medium':
        return <AlertCircle className={cn(baseClasses, "text-yellow-500")} />;
      case 'low':
      default:
        return <Info className={cn(baseClasses, "text-blue-500")} />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Network & Protocol Events</CardTitle>
        <CardDescription>A log of significant on-chain and protocol-level events.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                    {getSeverityIcon(event.severity)}
                </div>
                <div className="flex-1">
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.description}</p>
                    <p className="text-xs text-muted-foreground/70 pt-1">
                        {new Date(event.timestamp).toLocaleString()}
                    </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
