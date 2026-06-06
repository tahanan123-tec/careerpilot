"use client";

import React from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="card p-12 text-center max-w-2xl">
        <div className="text-6xl mb-6">⚠️</div>
        <h2 className="text-3xl font-heading font-bold mb-4 text-danger">
          Something went wrong
        </h2>
        <p className="text-textSecondary mb-8">
          {error.message || "An unexpected error occurred"}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-8 py-4 bg-card border border-border font-bold rounded-lg hover:border-accent transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}
