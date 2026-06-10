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
            "w-full rounded-xl border-2 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-secondary-900 placeholder-secondary-400 transition-all duration-200 focus:outline-none focus:ring-4 disabled:bg-secondary-100 disabled:cursor-not-allowed dark:bg-secondary-800/80 dark:text-white dark:placeholder-secondary-500",
            leftIcon ? "pl-11" : undefined,
            rightIcon ? "pr-11" : undefined,
            error
                ? "border-error-500 focus:border-error-500 focus:ring-error-500/10 dark:border-error-400"
                : success
                    ? "border-success-500 focus:border-success-500 focus:ring-success-500/10 dark:border-success-400"
                    : "border-secondary-200 focus:border-primary-500 focus:ring-primary-500/10 dark:border-secondary-600 dark:focus:border-primary-400 dark:focus:ring-primary-400/10",
            className
        );

        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2" htmlFor={props.id}>
                        {label}
                        {props.required && <span className="text-error-500 ml-1">*</span>}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-400 pointer-events-none">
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
                                <CheckCircle className="w-5 h-5 text-success-500" />
                            ) : rightIcon ? (
                                <span className="text-secondary-400">{rightIcon}</span>
                            ) : null}
                        </div>
                    )}
                </div>
                <div className="flex justify-between items-start mt-1.5">
                    <div className="flex-1">
                        {error && (
                            <p className="text-tiny text-error-600 dark:text-error-400 flex items-center gap-1">
                                {error}
                            </p>
                        )}
                        {helperText && !error && (
                            <p className="text-tiny text-secondary-500 dark:text-secondary-400">{helperText}</p>
                        )}
                    </div>
                    {maxCount && (
                        <span className={cn(
                            "text-tiny ml-2 transition-colors",
                            charCount > maxCount ? "text-error-600 font-medium" : "text-secondary-500"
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
