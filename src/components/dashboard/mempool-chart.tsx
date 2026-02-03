'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { mempoolData } from '@/lib/data';

const chartConfig = {
  vBytes: {
    label: 'Mempool (vBytes)',
    color: 'hsl(var(--primary))',
  },
};

export function MempoolChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Mempool Pressure Index</CardTitle>
        <CardDescription>
          Hourly mempool size in virtual bytes (vBytes).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart accessibilityLayer data={mempoolData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="hour"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              fontSize={12}
              tickFormatter={(value) => `${value}M`}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="vBytes" fill="var(--color-vBytes)" radius={4} />
          </BarChart>
        </ChartContainer>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          <span className="font-semibold">Interpretation:</span> Current mempool
          pressure is low, indicating cheaper and faster transaction
          confirmations.
        </p>
      </CardContent>
    </Card>
  );
}
