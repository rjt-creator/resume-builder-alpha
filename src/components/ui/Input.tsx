import React, { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";
import { CheckCircle, AlertCircle } from "lucide-react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
  helperText?: string;
  maxCount?: number;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, success, helperText, maxCount, leftIcon, rightIcon, type = "text", ...props }, ref) => {
    const [charCount, setCharCount] = React.useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setCharCount(e.target.value.length);
      if (props.onChange) {
        props.onChange(e);
      }
    };

    const inputClasses = cn(
      "w-full rounded-xl border bg-zinc-900/80 px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:outline-none focus:ring-4 disabled:opacity-50",
      leftIcon ? "pl-11" : undefined,
      rightIcon ? "pr-11" : undefined,
      error
        ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
        : success
          ? "border-green-500/60 focus:border-green-500 focus:ring-green-500/10"
          : "border-zinc-800 focus:border-[#B91C1C]/60 focus:ring-[#B91C1C]/10",
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-[13px] font-medium text-zinc-400 mb-2" htmlFor={props.id}>
            {label}
            {props.required && <span className="text-red-400 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={inputClasses}
            onChange={handleChange}
            {...props}
          />
          {(rightIcon || error || success) && (
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
              {error ? (
                <AlertCircle className="w-5 h-5 text-error-500" />
              ) : success ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : rightIcon ? (
                <span className="text-zinc-500">{rightIcon}</span>
              ) : null}
            </div>
          )}
        </div>
        <div className="flex justify-between items-start mt-1.5">
          <div className="flex-1">
            {error && (
              <p className="text-[11px] text-red-400 flex items-center gap-1">
                {error}
              </p>
            )}
            {helperText && !error && (
              <p className="text-[11px] text-zinc-500">{helperText}</p>
            )}
          </div>
          {maxCount && (
            <span className={cn(
              "text-[11px] ml-2 transition-colors",
              charCount > maxCount ? "text-red-400 font-medium" : "text-zinc-500"
            )}>
              {charCount}/{maxCount}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
