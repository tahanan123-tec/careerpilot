"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import JobCard from "@/components/JobCard";
import api from "@/lib/api";

export default function JobsPage() {
  const [cvUploaded, setCvUploaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check CV status
    fetch("http://localhost:8000/api/cv/status")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCvUploaded(data.data.uploaded || false);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    if (!cvUploaded) {
      alert("Please upload your CV first");
      return;
    }

    setSearching(true);
    setError(null);
    setJobs([]);

    try {
      const response = await api.post("/api/jobs/search", {
        query: query,
        num_results: 10,
      });

      if (response.data.success) {
        setJobs(response.data.data.jobs);
        if (response.data.data.jobs.length === 0) {
          setError("No jobs found. Try a different search query.");
        }
      } else {
        setError(response.data.error);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "Search failed. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const suggestedSearches = [
    "Find ML internships in Dhaka",
    "Remote Python developer jobs",
    "Senior data scientist positions",
    "Frontend engineer roles in London",
  ];

  if (loading) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="skeleton h-screen w-full"></div>
        </div>
      </main>
    );
  }

  if (!cvUploaded) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="card p-12 text-center">
            <div className="text-6xl mb-6">🔒</div>
            <h2 className="text-3xl font-heading font-bold mb-4">
              CV Required
            </h2>
            <p className="text-textSecondary mb-8 text-lg">
              Upload your CV first to search and score jobs
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2">Job Hunter</h1>
          <p className="text-textSecondary text-lg">
            Search jobs and see how they match your CV
          </p>
        </header>

        {/* Search Bar */}
        <div className="card p-6 mb-8">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder='Try: "Find ML internships in Dhaka"'
              className="flex-1 bg-background border border-border rounded-lg px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg"
            />
            <button
              onClick={handleSearch}
              disabled={!query.trim() || searching}
              className="px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {searching ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Suggested Searches */}
          {jobs.length === 0 && !searching && (
            <div>
              <p className="text-textSecondary text-sm mb-3">
                Try these searches:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestedSearches.map((search, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(search)}
                    className="px-4 py-2 bg-card border border-border rounded-lg text-sm hover:border-accent transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {searching && (
          <div className="text-center py-12">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-textSecondary text-lg">
              Searching jobs and analyzing fit scores...
            </p>
            <p className="text-textSecondary text-sm mt-2">
              This may take 20-30 seconds
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !searching && (
          <div className="card p-8 text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-danger text-lg mb-4">{error}</p>
            <button
              onClick={() => setError(null)}
              className="px-6 py-2 bg-danger text-white font-bold rounded-lg hover:bg-danger/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Results */}
        {jobs.length > 0 && !searching && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-heading font-bold">
                Found {jobs.length} jobs
              </h2>
              <p className="text-textSecondary text-sm">
                Sorted by match score
              </p>
            </div>

            <div className="space-y-6">
              {jobs.map((job, i) => (
                <div key={i} style={{ animationDelay: `${i * 50}ms` }}>
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {jobs.length === 0 && !searching && !error && (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-xl font-heading font-bold mb-4">
              Start your job search
            </h3>
            <p className="text-textSecondary">
              Type a natural language query like "Find ML internships in Dhaka"
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
