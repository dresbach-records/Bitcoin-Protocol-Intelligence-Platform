import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { events } from '@/lib/data';

export function EventsTable() {
  const severityVariant = {
    Low: 'outline',
    Medium: 'secondary',
    High: 'destructive',
  } as const;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Event</TableHead>
          <TableHead>Details</TableHead>
          <TableHead className="text-right">Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => (
          <TableRow key={event.id}>
            <TableCell>
              <div className="font-medium">{event.type}</div>
              <Badge
                variant={severityVariant[event.severity]}
                className="mt-1"
              >
                {event.severity}
              </Badge>
            </TableCell>
            <TableCell>
              <p className="text-sm text-muted-foreground">{event.details}</p>
            </TableCell>
            <TableCell className="text-right text-xs text-muted-foreground">
              {event.timestamp}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
