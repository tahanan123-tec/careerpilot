"use client";

import { useEffect, useState } from "react";
import CircularProgress from "./CircularProgress";

interface CVAnalysisProps {
  onClose: () => void;
}

interface SectionScore {
  score: number;
  suggestion: string;
}

interface AnalysisData {
  overall_score: number;
  sections: {
    experience: SectionScore;
    skills: SectionScore;
    education: SectionScore;
    projects: SectionScore;
  };
  missing: string[];
  strengths: string[];
}

export default function CVAnalysis({ onClose }: CVAnalysisProps) {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/cv/analyze")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAnalysis(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "#39FF14"; // green
    if (score >= 60) return "#FFE600"; // yellow
    return "#FF3131"; // red
  };

  const getScoreGlow = (score: number) => {
    if (score >= 80) return "text-glow-green";
    if (score >= 60) return "text-glow-yellow";
    return "text-glow-red";
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-50 animate-fade-slide-up">
        <div className="cyber-card p-8 max-w-2xl w-full text-center">
          <div className="w-16 h-16 border-4 border-[#FF2D78] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#7B7B9D] font-['Rajdhani'] text-lg">
            // Analyzing your CV with AI...
          </p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-50 animate-fade-slide-up">
        <div className="cyber-card p-8 max-w-2xl w-full text-center">
          <p className="text-[#FF3131] font-['Orbitron'] text-xl mb-4">Analysis Failed</p>
          <button onClick={onClose} className="btn-secondary px-6 py-2 rounded-lg">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="cyber-card p-6 md:p-8 max-w-4xl w-full my-8 relative animate-fade-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-[#FF3131]/20 border border-[#FF3131]/40 flex items-center justify-center hover:bg-[#FF3131]/30 transition-all text-[#FF3131] text-xl"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-['Orbitron'] font-black text-white mb-2">
            CV <span className="text-[#FF2D78] text-glow-pink">ANALYSIS</span>
          </h2>
          <p className="text-[#7B7B9D] font-['Rajdhani']">
            // AI-powered strength assessment
          </p>
        </div>

        {/* Overall Score */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <CircularProgress value={analysis.overall_score} size={200} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-6xl font-['Orbitron'] font-black ${getScoreGlow(analysis.overall_score)}`} style={{ color: getScoreColor(analysis.overall_score) }}>
                {analysis.overall_score}
              </span>
              <span className="text-[#7B7B9D] font-['Rajdhani'] text-sm uppercase tracking-widest mt-1">
                Overall
              </span>
            </div>
          </div>
        </div>

        {/* Section Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {Object.entries(analysis.sections).map(([section, data]) => (
            <div key={section} className="cyber-card p-4 border-[#FF2D78]/10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-['Orbitron'] font-bold text-white uppercase">
                  {section}
                </h3>
                <span 
                  className={`text-3xl font-['Orbitron'] font-black mono ${getScoreGlow(data.score)}`}
                  style={{ color: getScoreColor(data.score) }}
                >
                  {data.score}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="cyber-progress-track mb-3">
                <div 
                  className="cyber-progress-fill" 
                  style={{ 
                    width: `${data.score}%`,
                    background: `linear-gradient(90deg, ${getScoreColor(data.score)}, ${getScoreColor(data.score)})`
                  }}
                ></div>
              </div>

              {/* Suggestion */}
              <p className="text-[#7B7B9D] text-sm font-['Rajdhani'] leading-relaxed">
                💡 {data.suggestion}
              </p>
            </div>
          ))}
        </div>

        {/* Missing Items */}
        {analysis.missing && analysis.missing.length > 0 && (
          <div className="cyber-card p-4 mb-6 border-[#FFE600]/30 bg-[#FFE600]/5">
            <h3 className="text-lg font-['Orbitron'] font-bold text-[#FFE600] mb-3 flex items-center gap-2">
              <span>⚠</span> YOUR CV IS MISSING
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.missing.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-lg bg-[#FFE600]/10 border border-[#FFE600]/30 text-[#FFE600] text-sm font-['Rajdhani'] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Strengths */}
        {analysis.strengths && analysis.strengths.length > 0 && (
          <div className="cyber-card p-4 border-[#39FF14]/30 bg-[#39FF14]/5">
            <h3 className="text-lg font-['Orbitron'] font-bold text-[#39FF14] mb-3 flex items-center gap-2">
              <span>✓</span> STRENGTHS
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.strengths.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-lg bg-[#39FF14]/10 border border-[#39FF14]/30 text-[#39FF14] text-sm font-['Rajdhani'] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-8 text-center">
          <button
            onClick={onClose}
            className="btn-primary px-8 py-3 rounded-lg font-['Rajdhani'] font-bold text-lg uppercase tracking-wide"
          >
            Got It
          </button>
        </div>

        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF2D78]/30 rounded-tl-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#00F5FF]/30 rounded-br-2xl pointer-events-none"></div>
      </div>
    </div>
  );
}
