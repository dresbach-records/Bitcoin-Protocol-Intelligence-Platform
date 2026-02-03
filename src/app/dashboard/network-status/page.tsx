
'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Line,
  LineChart,
} from 'recharts';
import { propagationData, nodesData, forkEvents } from '@/lib/data';
import { Globe, Server } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const propagationChartConfig = {
  p50: {
    label: 'p50',
    color: 'hsl(var(--primary))',
  },
  p95: {
    label: 'p95',
    color: 'hsl(var(--muted-foreground))',
  },
};

function BlockPropagationChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Block Propagation Time</CardTitle>
        <CardDescription>
          Time (in milliseconds) for new blocks to reach 50% and 95% of
          observed nodes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={propagationChartConfig}
          className="h-[250px] w-full"
        >
          <LineChart accessibilityLayer data={propagationData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="block"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={(value) => `${value}ms`}
            />
            <Tooltip content={<ChartTooltipContent indicator="dot" />} />
            <Line
              dataKey="p50"
              type="monotone"
              stroke="var(--color-p50)"
              strokeWidth={2}
              dot={true}
            />
            <Line
              dataKey="p95"
              type="monotone"
              stroke="var(--color-p95)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

function NodeList() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Observer Node Connectivity</CardTitle>
                <CardDescription>Status and client diversity of our monitored node set.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Client</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead className="text-right">Latency</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {nodesData.map((node) => (
                            <TableRow key={node.id}>
                                <TableCell>
                                    <div className="font-medium">{node.client}</div>
                                    <div className="text-xs text-muted-foreground">{node.version}</div>
                                </TableCell>
                                <TableCell>{node.location}</TableCell>
                                <TableCell className="text-right">{node.latency}ms</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant="outline" className="text-green-500 border-green-500">Connected</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function ForkMonitor() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Fork & Re-org Events</CardTitle>
                <CardDescription>Recent chain reorganizations detected.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Depth</TableHead>
                            <TableHead>Detected</TableHead>
                            <TableHead className="text-right">Winning Hash</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {forkEvents.map((event) => (
                            <TableRow key={event.id}>
                                <TableCell>
                                    <Badge variant={event.depth > 1 ? 'destructive' : 'secondary'}>
                                        {event.depth} Block{event.depth > 1 ? 's' : ''}
                                    </Badge>
                                </TableCell>
                                <TableCell>{event.detected}</TableCell>
                                <TableCell className="text-right font-mono text-xs">{event.winningHash}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function ConnectivityMap() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Global Node Distribution
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex aspect-video items-center justify-center rounded-lg bg-muted/50">
                    <p className="text-center text-sm text-muted-foreground">
                        [Map visualization of node locations]
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}

const ChartFallback = () => (
    <Card>
        <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full mt-2" />
        </CardHeader>
        <CardContent>
            <Skeleton className="h-[250px] w-full" />
        </CardContent>
    </Card>
);

export default function NetworkStatusPage() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <PageHeader
        title="Network Status"
        subtitle="Deep dive into block propagation, node connectivity, and fork monitoring."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            {isClient ? <BlockPropagationChart /> : <ChartFallback />}
            <NodeList />
        </div>
        <div className="lg:col-span-1 space-y-6">
            <ConnectivityMap />
            <ForkMonitor />
        </div>
      </div>
    </div>
  );
}
