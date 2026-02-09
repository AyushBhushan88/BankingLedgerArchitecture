import { HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const GlassCard = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors duration-300",
        className
      )}
      {...props}
    >
      {/* Hover Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
);