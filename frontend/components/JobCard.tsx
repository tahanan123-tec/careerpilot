"use client";

import React, { useState } from "react";
import api from "@/lib/api";

interface JobCardProps {
  job: {
    title: string;
    company: string;
    location: string;
    description: string;
    url: string;
    salary?: string;
    posted_at?: string;
    match_score: number;
    reasoning: string;
    matched_skills: string[];
    missing_skills: string[];
  };
}

export default function JobCard({ job }: JobCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [saving, setSaving] = useState(false);

  // Determine score color
  const getScoreColor = (score: number) => {
    if (score >= 70) return { bg: "bg-success", border: "border-success", text: "text-success" };
    if (score >= 40) return { bg: "bg-warning", border: "border-warning", text: "text-warning" };
    return { bg: "bg-danger", border: "border-danger", text: "text-danger" };
  };

  const scoreColor = getScoreColor(job.match_score);

  const handleAddToTracker = async () => {
    setSaving(true);
    try {
      const response = await api.post("/api/tracker/applications", {
        company: job.company,
        role: job.title,
        status: "applied",
        match_score: job.match_score,
        matched_skills: job.matched_skills,
        missing_skills: job.missing_skills,
        job_url: job.url,
        location: job.location,
        salary: job.salary,
      });

      if (response.data.success) {
        alert("Added to tracker!");
      } else {
        alert(response.data.error);
      }
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to add to tracker");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`card p-6 border-l-4 ${scoreColor.border} animate-fade-slide-up`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-heading font-bold mb-1">{job.title}</h3>
          <p className="text-textSecondary">
            {job.company} • {job.location}
          </p>
        </div>

        {/* SVG Circular Progress Ring */}
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke={
                job.match_score >= 70
                  ? "#00E5A0"
                  : job.match_score >= 40
                  ? "#FFB800"
                  : "#FF4D6D"
              }
              strokeWidth="6"
              fill="none"
              strokeDasharray={`${(job.match_score / 100) * 201} 201`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`font-mono font-bold text-xl ${scoreColor.text}`}
            >
              {job.match_score}
            </span>
          </div>
        </div>
      </div>

      {/* Salary and Posted */}
      <div className="flex gap-4 mb-4 text-sm text-textSecondary">
        {job.salary && <span>💰 {job.salary}</span>}
        {job.posted_at && <span>📅 {job.posted_at}</span>}
      </div>

      {/* Reasoning */}
      <div className="mb-4">
        <p className="text-textSecondary text-sm leading-relaxed">
          {job.reasoning}
        </p>
      </div>

      {/* Skills */}
      <div className="space-y-3 mb-4">
        {job.matched_skills.length > 0 && (
          <div>
            <p className="text-xs text-textSecondary mb-2">Matched Skills:</p>
            <div className="flex flex-wrap gap-2">
              {job.matched_skills.slice(0, 6).map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-success/20 text-success text-xs rounded-full border border-success/30"
                >
                  {skill}
                </span>
              ))}
              {job.matched_skills.length > 6 && (
                <span className="px-3 py-1 text-success text-xs">
                  +{job.matched_skills.length - 6} more
                </span>
              )}
            </div>
          </div>
        )}

        {job.missing_skills.length > 0 && (
          <div>
            <p className="text-xs text-textSecondary mb-2">Missing Skills:</p>
            <div className="flex flex-wrap gap-2">
              {job.missing_skills.slice(0, 6).map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-border text-textSecondary text-xs rounded-full"
                >
                  {skill}
                </span>
              ))}
              {job.missing_skills.length > 6 && (
                <span className="px-3 py-1 text-textSecondary text-xs">
                  +{job.missing_skills.length - 6} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Description (expandable) */}
      {job.description && (
        <div className="mb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-accent text-sm hover:underline mb-2"
          >
            {expanded ? "Hide" : "Show"} Description
          </button>
          {expanded && (
            <p className="text-sm text-textSecondary leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 bg-accent text-background font-bold text-center rounded-lg hover:bg-accent/90 transition-colors"
        >
          Apply Now
        </a>
        <button
          onClick={handleAddToTracker}
          disabled={saving}
          className="px-6 py-2 bg-card border border-border font-bold rounded-lg hover:border-accent transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Add to Tracker"}
        </button>
      </div>
    </div>
  );
}
