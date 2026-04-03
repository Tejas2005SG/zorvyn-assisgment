"use client";

import * as React from "react";
import { Cell, Label, Pie, PieChart } from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatCompactCurrency } from "@/lib/dashboard";

interface ExpensePieChartProps {
  categories: Record<string, number>;
  totalExpenses: number;
}

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function ExpensePieChart({ categories, totalExpenses }: ExpensePieChartProps) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const chartData = React.useMemo(() => {
    return Object.entries(categories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, value], index) => ({
        name,
        value,
        fill: COLORS[index % COLORS.length],
      }));
  }, [categories]);

  const chartConfig = React.useMemo(() => {
    const config: ChartConfig = {};
    chartData.forEach((item, index) => {
      config[item.name] = {
        label: item.name,
        color: COLORS[index % COLORS.length],
      };
    });
    return config;
  }, [chartData]);

  if (chartData.length === 0) {
    return (
      <Card className="rounded-3xl border-border/80 bg-card/95">
        <CardHeader className="space-y-2">
          <Badge variant="secondary">Focus areas</Badge>
          <CardTitle className="text-2xl">Expense breakdown</CardTitle>
          <CardDescription>
            Category distribution of your outflow.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex h-[280px] items-center justify-center">
          <p className="text-muted-foreground">No expense data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden group rounded-3xl border-border/80 bg-card/95 transition-all hover:shadow-lg hover:shadow-muted/20">
      {/* Powder Glow Effect (Indigo/Blue brand glow) */}
      <div className="absolute -bottom-12 left-1/2 h-28 w-3/4 -translate-x-1/2 bg-[#19398d]/10 blur-[80px] pointer-events-none transition-all duration-700 group-hover:blur-[100px] group-hover:h-36" />
      
      <CardHeader className="relative z-10 space-y-2">
        <Badge variant="secondary">Focus areas</Badge>
        <CardTitle className="text-2xl">Expense breakdown</CardTitle>
        <CardDescription>
          Category distribution of your outflow.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[280px] w-full">
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <div className="flex min-w-[140px] items-center justify-between gap-4">
                      <span className="text-muted-foreground">{name}</span>
                      <span className="font-mono font-medium text-foreground">
                        {formatCompactCurrency(Number(value))}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={hoveredIndex !== null ? 108 : 100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              onMouseEnter={(_, index) => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ cursor: "pointer", transition: "all 0.2s ease" }}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  opacity={hoveredIndex === null || hoveredIndex === index ? 1 : 0.6}
                  style={{
                    transition: "all 0.2s ease",
                    filter: hoveredIndex === index ? "brightness(1.1)" : "brightness(1)",
                  }}
                />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-xl font-bold"
                        >
                          {formatCompactCurrency(totalExpenses)}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-muted-foreground text-xs"
                        >
                          Total
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {chartData.slice(0, 6).map((item, index) => (
            <div
              key={item.name}
              className={`flex items-center gap-2 rounded-lg p-1.5 transition-colors cursor-pointer ${
                hoveredIndex === index ? "bg-muted/70" : "hover:bg-muted/50"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: item.fill }}
              />
              <span className="truncate text-xs text-muted-foreground">
                {item.name}
              </span>
              <span className="ml-auto text-xs font-medium">
                {((item.value / totalExpenses) * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
