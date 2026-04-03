"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatCompactCurrency } from "@/lib/dashboard";

interface TrendData {
  label: string;
  value: number;
}

interface InsightsChartProps {
  data: TrendData[];
}

const chartConfig = {
  value: {
    label: "Balance",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function InsightsChart({ data }: InsightsChartProps) {
  return (
    <div className="rounded-3xl border border-border bg-muted/20 p-4">
      <ChartContainer config={chartConfig} className="h-[320px] w-full">
        <AreaChart
          accessibilityLayer
          data={data}
          margin={{
            top: 16,
            right: 16,
            bottom: 16,
            left: 16,
          }}
        >
          <defs>
            <linearGradient id="fillInsightsBalance" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-value)"
                stopOpacity={0.6}
              />
              <stop
                offset="95%"
                stopColor="var(--color-value)"
                stopOpacity={0.05}
              />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted/40" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            className="text-xs"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => formatCompactCurrency(value)}
            className="text-xs"
            width={65}
          />
          <ChartTooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={
              <ChartTooltipContent
                indicator="line"
                formatter={(value) => (
                  <div className="flex min-w-[130px] items-center justify-between gap-4">
                    <span className="text-muted-foreground">Balance</span>
                    <span className="font-mono font-medium text-foreground">
                      {formatCompactCurrency(Number(value))}
                    </span>
                  </div>
                )}
              />
            }
          />
          <Area
            dataKey="value"
            type="monotone"
            fill="url(#fillInsightsBalance)"
            fillOpacity={0.4}
            stroke="var(--color-value)"
            strokeWidth={2.5}
            dot={{
              fill: "var(--color-value)",
              strokeWidth: 2,
              r: 5,
            }}
            activeDot={{
              r: 7,
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
