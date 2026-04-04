import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  badge,
  stats,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  badge?: string;
  stats?: { label: string; value: string }[];
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden grid gap-6 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-muted/30 p-6 shadow-sm lg:grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
    >
      {/* Powder Glow Effect (Minimalist bottom gradient) using #19398d */}
      <div className="absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 bg-blue-500/15 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 h-40 w-1/2 -translate-x-1/2 bg-blue-500/10 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {eyebrow ? (
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {eyebrow}
            </Badge>
          ) : null}
          {badge ? <Badge variant="outline">{badge}</Badge> : null}
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
        {stats?.length ? (
          <div className="flex flex-wrap gap-3 sm:grid sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 min-w-[120px] rounded-2xl border border-border bg-background/70 px-4 py-3"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-xl font-semibold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {actions ? <div className="flex w-full items-start justify-start lg:w-auto lg:justify-end">{actions}</div> : null}
    </section>
  );
}
