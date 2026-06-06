"use client";

import React from "react";

interface GradientCardProps {
  variant?: "purple" | "blue" | "cyan" | "pink" | "multi" | "success" | "warning" | "danger";
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glassEffect?: boolean;
}

export default function GradientCard({
  variant = "multi",
  children,
  className = "",
  hoverEffect = true,
  glassEffect = false,
}: GradientCardProps) {
  const gradientClasses = {
    purple: "bg-gradient-to-br from-primary-purple/10 via-primary-purple/5 to-transparent border-primary-purple/20",
    blue: "bg-gradient-to-br from-primary-blue/10 via-primary-blue/5 to-transparent border-primary-blue/20",
    cyan: "bg-gradient-to-br from-primary-cyan/10 via-primary-cyan/5 to-transparent border-primary-cyan/20",
    pink: "bg-gradient-to-br from-primary-pink/10 via-primary-pink/5 to-transparent border-primary-pink/20",
    multi: "bg-gradient-to-br from-primary-purple/10 via-primary-blue/5 to-primary-cyan/10 border-primary-purple/20",
    success: "bg-gradient-to-br from-success/10 via-success/5 to-transparent border-success/20",
    warning: "bg-gradient-to-br from-warning/10 via-warning/5 to-transparent border-warning/20",
    danger: "bg-gradient-to-br from-danger/10 via-danger/5 to-transparent border-danger/20",
  };

  const hoverClass = hoverEffect
    ? "hover:shadow-[0_0_30px_rgba(124,77,255,0.15)] hover:-translate-y-1"
    : "";

  const glassClass = glassEffect ? "backdrop-blur-xl bg-white/5" : "bg-card";

  return (
    <div
      className={`${glassClass} ${gradientClasses[variant]} rounded-2xl border transition-all duration-300 ease-out ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
}
