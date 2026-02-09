import { HTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/utils";

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded-xl border border-gray-800 bg-card p-6 shadow-sm", className)}
      {...props}
    >
      {children}
    </div>
  )
);