"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  text?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({
  size = "md",
  className,
  text,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  const containerClasses = fullScreen
    ? "fixed inset-0 z-50 flex items-center justify-center min-h-screen w-full bg-background/80 backdrop-blur-sm"
    : "flex items-center justify-center min-h-[200px] w-full";

  return (
    <div className={cn(containerClasses, className)}>
      <div className="flex flex-col items-center gap-4">
        {/* Main spinner with pulsing effect */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full border-4 border-lime-400/20 animate-ping" />
          <div className="absolute inset-0 rounded-full border-4 border-lime-400/40 animate-pulse" />
          <Loader2
            className={cn(
              "animate-spin text-lime-400 relative z-10",
              sizeClasses[size]
            )}
            style={{
              animation: "spin 1s linear infinite",
            }}
          />
        </div>
        
        {text && (
          <p className="text-sm text-muted-foreground animate-pulse">
            {text}
          </p>
        )}
        
        {/* Loading dots animation */}
        {!text && (
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-lime-400 animate-bounce [animation-delay:-0.3s]" />
            <div className="h-2 w-2 rounded-full bg-lime-400 animate-bounce [animation-delay:-0.15s]" />
            <div className="h-2 w-2 rounded-full bg-lime-400 animate-bounce" />
          </div>
        )}
      </div>
    </div>
  );
}
