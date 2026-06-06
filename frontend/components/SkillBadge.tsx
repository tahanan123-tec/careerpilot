"use client";

import React, { useState } from "react";

interface SkillBadgeProps {
  skill: string;
  level?: "beginner" | "intermediate" | "advanced" | "missing";
  showTooltip?: boolean;
  className?: string;
}

export default function SkillBadge({
  skill,
  level = "intermediate",
  showTooltip = true,
  className = "",
}: SkillBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const levelStyles = {
    beginner: "bg-gradient-to-r from-blue-500 to-blue-600 text-white",
    intermediate: "bg-gradient-to-r from-purple-500 to-purple-600 text-white",
    advanced: "bg-gradient-to-r from-cyan-400 to-cyan-500 text-white",
    missing: "bg-transparent border-2 border-dashed border-gray-600 text-gray-400",
  };

  const tooltipText = {
    beginner: "Beginner Level",
    intermediate: "Intermediate Level",
    advanced: "Advanced Level",
    missing: "Skill Gap",
  };

  return (
    <div className="relative inline-block">
      <span
        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${levelStyles[level]} ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {skill}
      </span>
      {showTooltip && isHovered && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1.5 bg-card/95 backdrop-blur-md border border-border rounded-lg text-xs text-textPrimary whitespace-nowrap z-50 shadow-lg animate-fade-in">
          {tooltipText[level]}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 w-2 h-2 bg-card border-r border-b border-border rotate-45" />
        </div>
      )}
    </div>
  );
}
