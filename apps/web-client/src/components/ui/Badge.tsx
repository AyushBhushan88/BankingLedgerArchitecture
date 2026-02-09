import { cn } from "../../lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "error" | "default";
  className?: string;
}

export const Badge = ({ children, variant = "default", className }: BadgeProps) => {
  const variants = {
    success: "bg-green-900/30 text-green-400 border-green-900",
    warning: "bg-yellow-900/30 text-yellow-400 border-yellow-900",
    error: "bg-red-900/30 text-red-400 border-red-900",
    default: "bg-gray-800 text-gray-300 border-gray-700",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", variants[variant], className)}>
      {children}
    </span>
  );
};