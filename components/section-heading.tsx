import type React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mb-10 max-w-2xl text-center", className)}>
      {eyebrow ? <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">{eyebrow}</p> : null}
      <h2 className="text-balance text-3xl font-black md:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-muted-foreground">{children}</p> : null}
    </div>
  );
}
