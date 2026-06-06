"use client";

import React, { useEffect, useState } from "react";
import KanbanBoard from "@/components/KanbanBoard";
import api from "@/lib/api";

export default function TrackerPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"kanban" | "stats">("kanban");

  const fetchData = async () => {
    try {
      const [appsRes, statsRes] = await Promise.all([
        api.get("/api/tracker/applications"),
        api.get("/api/tracker/applications/stats"),
      ]);

      if (appsRes.data.success) {
        setApplications(appsRes.data.data.applications);
      }

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch tracker data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="skeleton h-screen w-full"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2">
            Application Tracker
          </h1>
          <p className="text-textSecondary text-lg">
            Manage your job applications
          </p>
        </header>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("kanban")}
            className={`px-6 py-3 rounded-lg font-bold transition-colors ${
              activeTab === "kanban"
                ? "bg-accent text-background"
                : "bg-card border border-border hover:border-accent"
            }`}
          >
            Kanban Board
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-6 py-3 rounded-lg font-bold transition-colors ${
              activeTab === "stats"
                ? "bg-accent text-background"
                : "bg-card border border-border hover:border-accent"
            }`}
          >
            Statistics
          </button>
        </div>

        {/* Content */}
        {activeTab === "kanban" ? (
          applications.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-6">📊</div>
              <h3 className="text-2xl font-heading font-bold mb-4">
                No Applications Yet
              </h3>
              <p className="text-textSecondary mb-8">
                Search for jobs and add them to your tracker
              </p>
              <a
                href="/jobs"
                className="inline-block px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Search Jobs
              </a>
            </div>
          ) : (
            <KanbanBoard applications={applications} onUpdate={fetchData} />
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Stats Cards */}
            <div className="card p-6 animate-fade-slide-up">
              <p className="text-textSecondary text-sm mb-2">Total Applications</p>
              <p className="text-4xl font-heading font-bold text-accent animate-count-up">
                {stats?.total || 0}
              </p>
            </div>

            <div className="card p-6 animate-fade-slide-up" style={{ animationDelay: "100ms" }}>
              <p className="text-textSecondary text-sm mb-2">Applied</p>
              <p className="text-4xl font-heading font-bold text-accent animate-count-up">
                {stats?.by_status?.applied || 0}
              </p>
            </div>

            <div className="card p-6 animate-fade-slide-up" style={{ animationDelay: "200ms" }}>
              <p className="text-textSecondary text-sm mb-2">Interviewing</p>
              <p className="text-4xl font-heading font-bold text-warning animate-count-up">
                {stats?.by_status?.interviewing || 0}
              </p>
            </div>

            <div className="card p-6 animate-fade-slide-up" style={{ animationDelay: "300ms" }}>
              <p className="text-textSecondary text-sm mb-2">Offers</p>
              <p className="text-4xl font-heading font-bold text-success animate-count-up">
                {stats?.by_status?.offer || 0}
              </p>
            </div>

            {/* Average Score */}
            {stats?.avg_score && (
              <div className="card p-6 animate-fade-slide-up" style={{ animationDelay: "400ms" }}>
                <p className="text-textSecondary text-sm mb-2">Avg Match Score</p>
                <p className="text-4xl font-heading font-bold font-mono text-success animate-count-up">
                  {Math.round(stats.avg_score)}
                </p>
              </div>
            )}

            {/* Response Rate */}
            {stats?.response_rate !== undefined && (
              <div className="card p-6 animate-fade-slide-up" style={{ animationDelay: "500ms" }}>
                <p className="text-textSecondary text-sm mb-2">Response Rate</p>
                <p className="text-4xl font-heading font-bold font-mono text-accent animate-count-up">
                  {Math.round(stats.response_rate)}%
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
