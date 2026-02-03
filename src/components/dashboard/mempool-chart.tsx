'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { getMempoolChartData } from '@/lib/data';

const chartData = getMempoolChartData();

const chartConfig = {
  size: {
    label: 'Mempool Size (MB)',
    color: 'hsl(var(--primary))',
  },
};

export function MempoolChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mempool Size</CardTitle>
        <CardDescription>Mempool size over the last 60 minutes.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            data={chartData}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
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
              unit=" MB"
            />
            <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillSize" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-size)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-size)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="size"
              type="natural"
              fill="url(#fillSize)"
              stroke="var(--color-size)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
          The current elevated mempool size suggests high network demand, which may lead to longer confirmation times and higher transaction fees.
        </p>
      </CardFooter>
    </Card>
  );
}
