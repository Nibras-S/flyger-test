"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useHaptics } from "@/hooks/useHaptics";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  isLoading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  isLoading,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const { trigger } = useHaptics();
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full border border-transparent active:scale-95 touch-manipulation min-h-[44px]";
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    trigger("light");
    if (onClick) onClick(e);
  };
  const variants = {
    primary: "bg-brand-primary text-white hover:bg-brand-hover",
    outline: "border-brand-primary text-brand-primary hover:bg-brand-light",
    ghost: "text-brand-gray hover:text-brand-dark hover:bg-brand-light",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        isLoading && "opacity-70 cursor-wait",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      onClick={handleClick}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </span>
      ) : children}
    </button>
  );
}
