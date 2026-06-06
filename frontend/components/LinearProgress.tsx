"use client";

import React, { useEffect, useState } from "react";

interface LinearProgressProps {
  value: number; // 0-100
  height?: number;
  variant?: "success" | "warning" | "danger" | "primary";
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

export default function LinearProgress({
  value,
  height = 8,
  variant = "primary",
  showLabel = false,
  animated = true,
  className = "",
}: LinearProgressProps) {
  const [displayValue, setDisplayValue] = useState(animated ? 0 : value);

  useEffect(() => {
    if (animated) {
      const duration = 1000;
      const steps = 60;
      const increment = value / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        setDisplayValue(Math.min(currentStep * increment, value));
        if (currentStep >= steps) clearInterval(timer);
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [value, animated]);

  const gradientClasses = {
    success: "bg-gradient-to-r from-success to-primary-cyan",
    warning: "bg-gradient-to-r from-warning to-[#FF8C00]",
    danger: "bg-gradient-to-r from-danger to-primary-pink",
    primary: "bg-gradient-to-r from-primary-purple to-primary-blue",
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className="w-full bg-white/10 rounded-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <div
          className={`h-full ${gradientClasses[variant]} transition-all duration-1000 ease-out rounded-full`}
          style={{ width: `${displayValue}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-textSecondary text-right">
          {Math.round(displayValue)}%
        </div>
      )}
    </div>
  );
}
