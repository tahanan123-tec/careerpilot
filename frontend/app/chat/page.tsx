"use client";

import { useEffect, useState } from "react";
import ChatWindow from "@/components/ChatWindow";
import Link from "next/link";

export default function ChatPage() {
  const [cvUploaded, setCvUploaded] = useState(false);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto">
          <div className="skeleton h-screen w-full"></div>
        </div>
      </main>
    );
  }

  if (!cvUploaded) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto">
          <div className="card p-12 text-center">
            <div className="text-6xl mb-6">🔒</div>
            <h2 className="text-3xl font-heading font-bold mb-4">
              CV Required
            </h2>
            <p className="text-textSecondary mb-8 text-lg">
              Upload your CV first to unlock the AI Assistant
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
      <div className="max-w-6xl mx-auto h-[calc(100vh-4rem)]">
        <ChatWindow cvUploaded={cvUploaded} />
      </div>
    </main>
  );
}
