import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, disabled, children, leftIcon, rightIcon, ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transform active:scale-[0.98] select-none";

        const variants = {
            primary: "bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:from-primary-500 hover:to-primary-600 focus:ring-primary-500 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 dark:shadow-primary-500/20",
            secondary: "bg-secondary-100 text-secondary-800 hover:bg-secondary-200 focus:ring-secondary-400 dark:bg-secondary-700 dark:text-secondary-100 dark:hover:bg-secondary-600 shadow-sm hover:shadow-md hover:-translate-y-0.5",
            outline: "border-2 border-secondary-300 bg-transparent text-secondary-700 hover:bg-secondary-50 hover:border-secondary-400 focus:ring-secondary-400 dark:border-secondary-600 dark:text-secondary-300 dark:hover:bg-secondary-800/50 dark:hover:border-secondary-500",
            ghost: "bg-transparent text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900 focus:ring-secondary-400 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-secondary-100",
            danger: "bg-gradient-to-r from-error-600 to-error-500 text-white hover:from-error-500 hover:to-error-600 focus:ring-error-500 shadow-lg shadow-error-500/25 hover:shadow-xl hover:shadow-error-500/30 hover:-translate-y-0.5",
        };

        const sizes = {
            sm: "px-3.5 py-2 text-sm gap-1.5",
            md: "px-5 py-2.5 text-sm gap-2",
            lg: "px-7 py-3.5 text-base gap-2.5",
        };

        const iconSizes = {
            sm: "w-4 h-4",
            md: "w-4 h-4",
            lg: "w-5 h-5",
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading ? (
                    <svg className={cn("animate-spin", iconSizes[size], leftIcon || rightIcon ? "" : "-ml-1 mr-2")} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                ) : leftIcon ? (
                    <span className={cn(iconSizes[size], "flex-shrink-0")}>{leftIcon}</span>
                ) : null}
                <span>{children}</span>
                {!isLoading && rightIcon && (
                    <span className={cn(iconSizes[size], "flex-shrink-0")}>{rightIcon}</span>
                )}
            </button>
        );
    }
);

Button.displayName = "Button";

export default Button;
