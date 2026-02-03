'use client';
import { Line, LineChart, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { getFeeData } from '@/lib/data';

const chartData = getFeeData();

const chartConfig = {
  high: {
    label: 'High Priority (sat/vB)',
    color: 'hsl(var(--chart-4))',
  },
  medium: {
    label: 'Medium Priority (sat/vB)',
    color: 'hsl(var(--chart-3))',
  },
  low: {
    label: 'Low Priority (sat/vB)',
    color: 'hsl(var(--chart-1))',
  },
};

export function FeeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Fee Estimation</CardTitle>
        <CardDescription>
          Estimated fees in satoshis per virtual byte (sat/vB) for different confirmation times.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <LineChart data={chartData} accessibilityLayer>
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
              unit=" sat/vB"
            />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 2 }}
              content={<ChartTooltipContent />}
            />
            <Legend content={<ChartLegendContent />} />
            <Line
              dataKey="high"
              type="monotone"
              stroke="var(--color-high)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="medium"
              type="monotone"
              stroke="var(--color-medium)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="low"
              type="monotone"
              stroke="var(--color-low)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
