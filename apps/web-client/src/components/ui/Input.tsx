import { InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "../../lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    // Generate a unique ID if one isn't provided
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className="space-y-2 w-full">
        {label && (
          <label 
            htmlFor={inputId} 
            className="text-sm font-medium text-gray-400 ml-1"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "glass-input flex h-11 w-full rounded-xl px-4 py-2 text-sm placeholder:text-gray-600 focus:outline-none transition-all duration-300",
            error && "border-red-500/50 focus:border-red-500",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-400 ml-1">{error}</p>}
      </div>
    );
  }
);