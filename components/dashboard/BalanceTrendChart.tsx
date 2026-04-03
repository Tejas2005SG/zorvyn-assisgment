"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

interface BalanceTrendChartProps {
  data: TrendData[];
}

const chartConfig = {
  value: {
    label: "Balance",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function BalanceTrendChart({ data }: BalanceTrendChartProps) {
  const latestValue = data[data.length - 1]?.value ?? 0;
  const firstValue = data[0]?.value ?? 0;
  const percentChangeNum = firstValue > 0
    ? ((latestValue - firstValue) / firstValue) * 100
    : 0;
  const isPositive = percentChangeNum >= 0;
  const percentChange = `${isPositive ? "+" : ""}${percentChangeNum.toFixed(1)}%`;

  return (
    <Card className="rounded-3xl border-border/80 bg-card/95">
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary">Operating pulse</Badge>
          <div className={`flex items-center gap-1.5 text-sm ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span className="font-medium">{percentChange}</span>
          </div>
        </div>
        <CardTitle className="text-2xl">Balance cadence</CardTitle>
        <CardDescription>
          A compact monthly read of the current treasury position.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              top: 12,
              right: 12,
              bottom: 12,
              left: 12,
            }}
          >
            <defs>
              <linearGradient id="fillBalance" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-value)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-value)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted/30" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => formatCompactCurrency(value)}
              className="text-xs"
              width={60}
            />
            <ChartTooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={
                <ChartTooltipContent
                  indicator="line"
                  formatter={(value, name) => (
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
              fill="url(#fillBalance)"
              fillOpacity={0.4}
              stroke="var(--color-value)"
              strokeWidth={2}
              dot={{
                fill: "var(--color-value)",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                r: 6,
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
