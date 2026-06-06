"use client";

import React, { useState, useEffect, useRef } from "react";
import api from "@/lib/api";

interface Message {
  id?: number;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  timestamp?: string;
}

export default function ChatWindow({ cvUploaded }: { cvUploaded: boolean }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedPrompts = [
    "What are my strongest skills?",
    "Am I ready for senior ML roles?",
    "What skills am I missing for data science?",
    "Create a 3-month learning roadmap for me",
  ];

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    if (!cvUploaded) {
      alert("Please upload your CV first to use the AI assistant");
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/api/chat", {
        message: input,
        conversation_id: conversationId,
        history: messages.map((m) => ({ role: m.role, content: m.content })),
      });

      if (response.data.success) {
        const assistantMessage: Message = {
          role: "assistant",
          content: response.data.data.message,
          sources: response.data.data.sources,
          timestamp: response.data.data.timestamp,
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setConversationId(response.data.data.conversation_id);
      } else {
        alert(response.data.error);
        // Remove the user message if request failed
        setMessages((prev) => prev.slice(0, -1));
      }
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to send message");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt);
  };

  const handleNewConversation = async () => {
    try {
      const response = await api.post("/api/chat/new");
      if (response.data.success) {
        setConversationId(response.data.data.conversation_id);
        setMessages([]);
      }
    } catch (error) {
      console.error("Failed to create new conversation");
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-heading font-bold mb-1">AI Assistant</h2>
          <p className="text-textSecondary text-sm">
            Chat with your career co-pilot
          </p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={handleNewConversation}
            className="px-4 py-2 bg-card border border-border rounded-lg text-sm hover:border-accent transition-colors"
          >
            New Conversation
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-6">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">💬</div>
            <h3 className="text-xl font-heading font-bold mb-4">
              Start a conversation
            </h3>
            <p className="text-textSecondary mb-8">
              Ask me anything about your career, skills, or job search
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {suggestedPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestedPrompt(prompt)}
                  className="card p-4 text-left text-sm hover:border-accent transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              } animate-fade-slide-up`}
            >
              <div
                className={`max-w-[80%] ${
                  msg.role === "user"
                    ? "bg-accent text-background"
                    : "bg-card border border-border"
                } rounded-2xl p-4`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-textSecondary mb-1">Sources:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((source, j) => (
                        <span
                          key={j}
                          className="text-xs px-2 py-1 bg-background rounded"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start animate-fade-slide-up">
            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                <div
                  className="w-2 h-2 rounded-full bg-accent animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 rounded-full bg-accent animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></div>
                <span className="text-textSecondary text-sm ml-2">
                  Thinking...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="card p-4">
        <div className="flex gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              cvUploaded
                ? "Ask me anything about your career..."
                : "Upload your CV first to start chatting"
            }
            disabled={!cvUploaded || loading}
            className="flex-1 bg-background border border-border rounded-lg px-4 py-3 resize-none focus:outline-none focus:border-accent transition-colors disabled:opacity-50"
            rows={3}
          />
          <button
            onClick={handleSend}
            disabled={!cvUploaded || !input.trim() || loading}
            className="px-6 py-3 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
        <p className="text-textSecondary text-xs mt-2">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
