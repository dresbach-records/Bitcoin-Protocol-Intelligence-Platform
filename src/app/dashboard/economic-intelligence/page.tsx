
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
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';
import {
  utxoDistributionData,
  feeEstimateData,
  currentFeeTiers,
  economicMetrics,
} from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/dashboard/stat-card';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


const utxoChartConfig = {
  count: {
    label: 'UTXO Count',
    color: 'hsl(var(--primary))',
  },
};

function UtxoDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>UTXO Set Distribution</CardTitle>
        <CardDescription>Number of Unspent Transaction Outputs by value range.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={utxoChartConfig} className="h-[300px] w-full">
          <BarChart
            data={utxoDistributionData}
            margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            accessibilityLayer
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="range"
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
              tickFormatter={(value) => `${Number(value) / 1_000_000}M`}
            />
            <Tooltip
              content={<ChartTooltipContent indicator="dot" />}
              formatter={(value) => new Intl.NumberFormat('en-US').format(Number(value))}
            />
            <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const feeEstimateConfig = {
    nextBlock: { label: "Next Block", color: "hsl(var(--primary))" },
    oneHour: { label: "~1 Hour", color: "hsl(var(--accent-foreground))" },
    sixHours: { label: "~6 Hours", color: "hsl(var(--muted-foreground))" },
}

function FeeEstimateChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Historical Fee Estimates (sat/vB)</CardTitle>
                <CardDescription>Fee rates required for different confirmation time targets over the last 6 hours.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={feeEstimateConfig} className="h-[300px] w-full">
                    <AreaChart
                        data={feeEstimateData}
                        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                        accessibilityLayer
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="time"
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
                        />
                        <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                        <Legend content={({ payload }) => (
                            <div className="flex justify-center gap-4 mt-4 text-xs">
                                {payload?.map((entry) => (
                                    <div key={entry.value} className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: entry.color}}></div>
                                        {entry.value}
                                    </div>
                                ))}
                            </div>
                        )} />
                        <Area type="monotone" dataKey="nextBlock" stackId="1" stroke="var(--color-nextBlock)" fill="var(--color-nextBlock)" fillOpacity={0.4} />
                        <Area type="monotone" dataKey="oneHour" stackId="1" stroke="var(--color-oneHour)" fill="var(--color-oneHour)" fillOpacity={0.3} />
                        <Area type="monotone" dataKey="sixHours" stackId="1" stroke="var(--color-sixHours)" fill="var(--color-sixHours)" fillOpacity={0.2} />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

const tierVariant = {
    High: 'destructive',
    Medium: 'secondary',
    Low: 'outline',
    'No Priority': 'outline',
} as const;

function CurrentFeeTiers() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Current Fee Rate Tiers</CardTitle>
                <CardDescription>Live fee market estimates for transaction confirmation.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Priority</TableHead>
                            <TableHead>Fee Rate (sat/vB)</TableHead>
                            <TableHead>Expected Confirmation</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentFeeTiers.map((tier) => (
                            <TableRow key={tier.priority}>
                                <TableCell>
                                    <Badge variant={tierVariant[tier.priority]}>{tier.priority}</Badge>
                                </TableCell>
                                <TableCell className="font-mono">{tier.rate}</TableCell>
                                <TableCell className="text-muted-foreground">{tier.description}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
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
            <Skeleton className="h-[300px] w-full" />
        </CardContent>
    </Card>
);

export default function EconomicIntelligencePage() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <PageHeader
        title="Economic Intelligence"
        subtitle="Analyze UTXO efficiency, model fee pressure, and simulate costs."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {economicMetrics.map((metric) => (
          <StatCard key={metric.title} metric={metric} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
            {isClient ? <FeeEstimateChart /> : <ChartFallback />}
        </div>
        <div className="lg:col-span-2 space-y-6">
            <CurrentFeeTiers />
        </div>
      </div>
      {isClient ? <UtxoDistributionChart /> : <ChartFallback />}
    </div>
  );
}
