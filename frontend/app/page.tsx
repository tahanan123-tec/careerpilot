"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CVUpload from "@/components/CVUpload";
import CVAnalysis from "@/components/CVAnalysis";
import CountUpNumber from "@/components/CountUpNumber";

// Dynamic import to avoid build errors
let useSession: any;
try {
  const nextAuth = require("next-auth/react");
  useSession = nextAuth.useSession;
} catch {
  useSession = () => ({ data: null });
}

export default function Dashboard() {
  const { data: session } = useSession();
  const [cvStatus, setCvStatus] = useState<any>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const firstName = session?.user?.name?.split(" ")[0] || "Pilot";

  const fetchCVStatus = () => {
    fetch("http://localhost:8000/api/cv/status")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCvStatus(data.data);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchCVStatus();
  }, []);

  const handleUploadComplete = () => {
    setShowUpload(false);
    fetchCVStatus();
    // Show analysis automatically after upload
    setTimeout(() => setShowAnalysis(true), 500);
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 animate-fade-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl neon-flicker">⚡</span>
            <h1 className="text-4xl md:text-5xl font-['Orbitron'] font-black text-white">
              HEY, <span className="text-[#FF2D78] text-glow-pink">{firstName.toUpperCase()}</span>!
            </h1>
          </div>
          <p className="text-[#7B7B9D] text-base md:text-lg ml-14 font-['Rajdhani']">
            // Initializing Career Navigation System...
          </p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {/* Applications Sent */}
          <div className="cyber-card stat-card-pink p-5 animate-fade-slide-up group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-[#7B7B9D] text-sm mb-2 font-['Rajdhani'] font-medium uppercase tracking-wider">Applications</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-['Orbitron'] font-black text-[#FF2D78] text-glow-pink">
                    <CountUpNumber end={0} duration={1000} />
                  </h2>
                  <span className="text-xs mono text-[#39FF14]">↑0%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF2D78]/20 to-[#BF00FF]/20 border border-[#FF2D78]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">📧</span>
              </div>
            </div>
            <div className="cyber-progress-track">
              <div className="cyber-progress-fill" style={{ width: "0%" }}></div>
            </div>
          </div>

          {/* Interviews */}
          <div className="cyber-card stat-card-cyan p-5 animate-fade-slide-up group" style={{ animationDelay: "50ms" }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-[#7B7B9D] text-sm mb-2 font-['Rajdhani'] font-medium uppercase tracking-wider">Interviews</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-['Orbitron'] font-black text-[#00F5FF] text-glow-cyan">
                    <CountUpNumber end={0} duration={1000} />
                  </h2>
                  <span className="text-xs mono text-[#39FF14]">↑0%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#BF00FF]/20 border border-[#00F5FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🎯</span>
              </div>
            </div>
            <div className="cyber-progress-track">
              <div className="cyber-progress-fill" style={{ width: "0%" }}></div>
            </div>
          </div>

          {/* Skill Progress */}
          <div className="cyber-card stat-card-purple p-5 animate-fade-slide-up group" style={{ animationDelay: "100ms" }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-[#7B7B9D] text-sm mb-2 font-['Rajdhani'] font-medium uppercase tracking-wider">Skill Level</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-['Orbitron'] font-black text-[#BF00FF] text-glow-purple">
                    <CountUpNumber end={cvStatus?.uploaded ? 100 : 0} duration={1000} />
                    <span className="text-2xl mono">%</span>
                  </h2>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BF00FF]/20 to-[#FF2D78]/20 border border-[#BF00FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">🚀</span>
              </div>
            </div>
            <div className="cyber-progress-track">
              <div className="cyber-progress-fill" style={{ width: cvStatus?.uploaded ? "100%" : "0%" }}></div>
            </div>
          </div>

          {/* Weekly Goal */}
          <div className="cyber-card stat-card-green p-5 animate-fade-slide-up group" style={{ animationDelay: "150ms" }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-[#7B7B9D] text-sm mb-2 font-['Rajdhani'] font-medium uppercase tracking-wider">Weekly Goals</p>
                <div className="flex items-baseline gap-1">
                  <h2 className="text-5xl font-['Orbitron'] font-black text-[#39FF14] text-glow-green">
                    <CountUpNumber end={0} duration={1000} />
                  </h2>
                  <span className="text-2xl font-['Orbitron'] font-black text-[#4A4A6A]">/</span>
                  <span className="text-3xl font-['Orbitron'] font-black text-[#7B7B9D]">5</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#39FF14]/20 to-[#00F5FF]/20 border border-[#39FF14]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl">✓</span>
              </div>
            </div>
            <div className="cyber-progress-track">
              <div className="cyber-progress-fill" style={{ width: "0%" }}></div>
            </div>
          </div>
        </div>

        {/* CV Status Banner */}
        {!cvStatus?.uploaded && (
          <div className="cyber-card p-6 mb-8 border-[#FF2D78]/30 pulse-glow animate-fade-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#FF2D78]/10 border-2 border-[#FF2D78]/40 flex items-center justify-center">
                  <span className="text-3xl">⚠️</span>
                </div>
                <div>
                  <p className="text-lg font-['Orbitron'] font-bold text-[#FF2D78] mb-1">// SYSTEM ALERT</p>
                  <p className="text-[#7B7B9D] text-sm font-['Rajdhani']">
                    Upload CV to unlock AI-powered job matching & career insights
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowUpload(true)}
                className="px-6 py-3 btn-primary rounded-lg font-['Rajdhani'] text-base uppercase tracking-wide"
              >
                Upload CV
              </button>
            </div>
          </div>
        )}

        {cvStatus?.uploaded && (
          <div className="cyber-card p-6 mb-8 border-[#39FF14]/30 animate-fade-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#39FF14]/10 border-2 border-[#39FF14]/40 flex items-center justify-center">
                  <span className="text-3xl">✓</span>
                </div>
                <div>
                  <p className="text-lg font-['Orbitron'] font-bold text-[#39FF14] text-glow-green mb-1">// SYSTEM READY</p>
                  <p className="text-[#7B7B9D] text-sm font-['Rajdhani']">
                    <span className="mono text-[#00F5FF]">{cvStatus.filename}</span> • {cvStatus.chunk_count} sections analyzed
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAnalysis(true)}
                  className="px-6 py-3 btn-primary rounded-lg font-['Rajdhani'] font-bold uppercase tracking-wide"
                >
                  View Analysis
                </button>
                <button
                  onClick={() => setShowUpload(true)}
                  className="px-4 py-2 btn-secondary rounded-lg font-['Rajdhani'] text-sm uppercase tracking-wide"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {showUpload && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 z-50 animate-fade-slide-up">
            <div className="max-w-2xl w-full relative">
              <button
                onClick={() => setShowUpload(false)}
                className="absolute -top-4 -right-4 w-12 h-12 bg-[#FF3131]/20 border-2 border-[#FF3131]/40 rounded-full flex items-center justify-center hover:bg-[#FF3131]/30 transition-all text-[#FF3131] hover:scale-110 font-['Orbitron'] text-xl"
              >
                ✕
              </button>
              <CVUpload onUploadComplete={handleUploadComplete} />
            </div>
          </div>
        )}

        {/* CV Analysis Modal */}
        {showAnalysis && (
          <CVAnalysis onClose={() => setShowAnalysis(false)} />
        )}

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-xl font-['Orbitron'] font-bold text-white mb-1 uppercase tracking-wider">// Quick Access</h3>
          <div className="h-px bg-gradient-to-r from-[#FF2D78] via-[#00F5FF] to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <Link
            href="/chat"
            className={`cyber-card p-6 cursor-pointer group animate-fade-slide-up ${
              !cvStatus?.uploaded ? "opacity-50 pointer-events-none" : ""
            }`}
            style={{ animationDelay: "250ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FF2D78] to-[#BF00FF] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-lg shadow-[#FF2D78]/30">
                💬
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-['Orbitron'] font-bold mb-1 text-white">AI ASSISTANT</h3>
                <p className="text-[#7B7B9D] text-sm font-['Rajdhani'] leading-tight">
                  Neural network career advisor
                </p>
                {!cvStatus?.uploaded && (
                  <span className="text-xs mono text-[#FFE600] mt-2 block">⚠ CV Required</span>
                )}
              </div>
            </div>
          </Link>

          <Link
            href="/jobs"
            className={`cyber-card p-6 cursor-pointer group animate-fade-slide-up ${
              !cvStatus?.uploaded ? "opacity-50 pointer-events-none" : ""
            }`}
            style={{ animationDelay: "300ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00F5FF] to-[#BF00FF] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-lg shadow-[#00F5FF]/30">
                🔍
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-['Orbitron'] font-bold mb-1 text-white">JOB HUNTER</h3>
                <p className="text-[#7B7B9D] text-sm font-['Rajdhani'] leading-tight">
                  AI-powered job matching
                </p>
                {!cvStatus?.uploaded && (
                  <span className="text-xs mono text-[#FFE600] mt-2 block">⚠ CV Required</span>
                )}
              </div>
            </div>
          </Link>

          <Link 
            href="/tracker" 
            className="cyber-card p-6 cursor-pointer group animate-fade-slide-up" 
            style={{ animationDelay: "350ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00F5FF] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-lg shadow-[#39FF14]/30">
                📊
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-['Orbitron'] font-bold mb-1 text-white">TRACKER</h3>
                <p className="text-[#7B7B9D] text-sm font-['Rajdhani'] leading-tight">
                  Application status monitor
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
