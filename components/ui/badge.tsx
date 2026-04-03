import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary" | "outline" | "success" | "warning" | "destructive" | "purple";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary/10 text-primary border border-primary/15",
  secondary: "bg-secondary text-secondary-foreground border border-border",
  outline: "bg-background text-muted-foreground border border-border",
  success: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/15",
  warning: "bg-amber-500/10 text-amber-700 border border-amber-500/20",
  destructive: "bg-destructive/10 text-destructive border border-destructive/20",
  purple: "bg-violet-500/10 text-violet-700 border border-violet-500/20",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
