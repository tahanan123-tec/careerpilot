"use client";

import React, { useState, useCallback } from "react";
import api from "@/lib/api";

type UploadStage = "idle" | "parsing" | "chunking" | "embedding" | "ready" | "error";

export default function CVUpload({ onUploadComplete }: { onUploadComplete?: () => void }) {
  const [stage, setStage] = useState<UploadStage>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadData, setUploadData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    if (!file.name.endsWith(".pdf")) {
      setError("Only PDF files are supported");
      setStage("error");
      return;
    }

    try {
      setError(null);
      const formData = new FormData();
      formData.append("file", file);

      // Simulate progress stages
      setStage("parsing");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setStage("chunking");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setStage("embedding");
      const response = await api.post("/api/cv/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setUploadData(response.data.data);
        setStage("ready");
        onUploadComplete?.();
      } else {
        setError(response.data.error);
        setStage("error");
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "Upload failed");
      setStage("error");
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleUpload(file);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  };

  return (
    <div className="card p-8">
      {/* Upload Zone */}
      {stage === "idle" && (
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            isDragging
              ? "border-accent bg-accent/10"
              : "border-border hover:border-accent/50"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-heading font-bold mb-2">
            Upload Your CV
          </h3>
          <p className="text-textSecondary mb-6">
            Drag and drop your PDF here, or click to browse
          </p>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileInput}
            className="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            className="inline-block px-6 py-3 bg-accent text-background font-bold rounded-lg cursor-pointer hover:bg-accent/90 transition-colors"
          >
            Choose File
          </label>
          <p className="text-textSecondary text-sm mt-4">Max file size: 10MB</p>
        </div>
      )}

      {/* Processing Stages */}
      {(stage === "parsing" || stage === "chunking" || stage === "embedding") && (
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <div className="space-y-3">
            <StageIndicator label="Parsing PDF" completed={stage !== "parsing"} active={stage === "parsing"} />
            <StageIndicator label="Chunking by sections" completed={stage === "embedding"} active={stage === "chunking"} />
            <StageIndicator label="Embedding with AI" completed={false} active={stage === "embedding"} />
          </div>
        </div>
      )}

      {/* Success */}
      {stage === "ready" && uploadData && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">✓</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-success mb-4">
            CV Ready!
          </h3>
          <div className="space-y-2 text-textSecondary">
            <p>📄 {uploadData.filename}</p>
            <p>📦 {uploadData.chunk_count} chunks created</p>
            <p>📂 Sections: {uploadData.sections?.join(", ")}</p>
          </div>
        </div>
      )}

      {/* Error */}
      {stage === "error" && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-danger/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">✗</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-danger mb-4">
            Upload Failed
          </h3>
          <p className="text-textSecondary mb-6">{error}</p>
          <button
            onClick={() => setStage("idle")}
            className="px-6 py-3 bg-danger text-white font-bold rounded-lg hover:bg-danger/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

function StageIndicator({
  label,
  completed,
  active,
}: {
  label: string;
  completed: boolean;
  active: boolean;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center ${
          completed
            ? "bg-success text-background"
            : active
            ? "bg-accent text-background animate-pulse"
            : "bg-border text-textSecondary"
        }`}
      >
        {completed ? "✓" : active ? "•" : "○"}
      </div>
      <span
        className={`${
          active ? "text-textPrimary font-bold" : "text-textSecondary"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
