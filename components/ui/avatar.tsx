import { UserCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";

function Avatar({
  initials,
  className,
}: {
  initials?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 bg-primary/10 text-sm font-semibold text-primary",
        className
      )}
    >
      {initials ? initials : <UserCircle2 className="h-5 w-5" />}
    </div>
  );
}

export { Avatar };
