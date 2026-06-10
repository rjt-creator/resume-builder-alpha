import React, { TextareaHTMLAttributes, forwardRef, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
    maxCount?: number;
    autoResize?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, helperText, maxCount, autoResize = false, ...props }, ref) => {
        const [charCount, setCharCount] = React.useState(0);
        const textareaRef = useRef<HTMLTextAreaElement | null>(null);

        const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            setCharCount(e.target.value.length);

            if (autoResize && textareaRef.current) {
                textareaRef.current.style.height = "auto";
                textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
            }

            if (props.onChange) {
                props.onChange(e);
            }
        };

        useEffect(() => {
            if (autoResize && textareaRef.current) {
                textareaRef.current.style.height = "auto";
                textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
            }
        }, [autoResize, props.value]);

        return (
            <div className="w-full">
                {label && (
                    <label className="label" htmlFor={props.id}>
                        {label}
                        {props.required && <span className="text-error-500 ml-1">*</span>}
                    </label>
                )}
                <textarea
                    ref={(node) => {
                        textareaRef.current = node;
                        if (typeof ref === "function") {
                            ref(node);
                        } else if (ref) {
                            ref.current = node;
                        }
                    }}
                    className={cn(
                        "input min-h-[100px] resize-y",
                        autoResize && "resize-none overflow-hidden",
                        error && "border-error-500 focus:border-error-500 focus:ring-error-500/20",
                        className
                    )}
                    onChange={handleChange}
                    {...props}
                />
                <div className="flex justify-between items-start mt-1">
                    <div className="flex-1">
                        {error && <p className="text-tiny text-error-600 dark:text-error-400">{error}</p>}
                        {helperText && !error && (
                            <p className="text-tiny text-secondary-500 dark:text-secondary-400">{helperText}</p>
                        )}
                    </div>
                    {maxCount && (
                        <span className={cn(
                            "text-tiny ml-2",
                            charCount > maxCount ? "text-error-600" : "text-secondary-500"
                        )}>
                            {charCount}/{maxCount}
                        </span>
                    )}
                </div>
            </div>
        );
    }
);

Textarea.displayName = "Textarea";

export default Textarea;
