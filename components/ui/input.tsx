import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, error, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base text-slate-900 transition-all duration-200",
        "placeholder:text-slate-400",
        "focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50",
        "dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500",
        "dark:focus:border-orange-500 dark:focus:ring-orange-500/20",
        error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
