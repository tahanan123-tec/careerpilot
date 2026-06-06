"use client";

import { useEffect, useState } from "react";

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchNotifications = () => {
    fetch("http://localhost:8000/api/notifications/")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setNotifications(data.data);
        }
      });
  };

  const fetchUnreadCount = () => {
    fetch("http://localhost:8000/api/notifications/unread-count")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUnreadCount(data.data.count);
        }
      });
  };

  useEffect(() => {
    fetchNotifications();
    fetchUnreadCount();
    
    // Poll every 30 seconds
    const interval = setInterval(() => {
      fetchUnreadCount();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id: number) => {
    fetch(`http://localhost:8000/api/notifications/${id}/read`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          fetchNotifications();
          fetchUnreadCount();
        }
      });
  };

  const markAllAsRead = () => {
    fetch("http://localhost:8000/api/notifications/mark-all-read", {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          fetchNotifications();
          fetchUnreadCount();
        }
      });
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "cv_processed":
        return "✓";
      case "job_match":
        return "🎯";
      case "deadline":
        return "⚠";
      case "reminder":
        return "🔔";
      default:
        return "ℹ";
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "cv_processed":
        return "#39FF14";
      case "job_match":
        return "#00F5FF";
      case "deadline":
        return "#FFE600";
      case "reminder":
        return "#FF2D78";
      default:
        return "#7B7B9D";
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative w-10 h-10 rounded-xl bg-[#12121E] border border-[#FF2D78]/20 hover:border-[#FF2D78]/40 flex items-center justify-center transition-all group"
      >
        <span className="text-xl">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF3131] border-2 border-[#0A0A0F] flex items-center justify-center text-xs font-['Orbitron'] font-bold text-white animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {showDropdown && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowDropdown(false)}
          ></div>

          {/* Dropdown */}
          <div className="absolute right-0 mt-2 w-96 max-w-[calc(100vw-2rem)] z-50 animate-fade-slide-up">
            <div className="cyber-card border-[#FF2D78]/30 max-h-[80vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-[#FF2D78]/20 flex items-center justify-between">
                <h3 className="text-lg font-['Orbitron'] font-bold text-white">
                  NOTIFICATIONS
                </h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs font-['Rajdhani'] text-[#00F5FF] hover:text-[#00F5FF]/80 uppercase tracking-wide"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {/* Notifications List */}
              <div className="overflow-y-auto flex-1">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-[#7B7B9D] font-['Rajdhani']">
                      No notifications yet
                    </p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => !notif.read && markAsRead(notif.id)}
                      className={`p-4 border-b border-[#FF2D78]/10 cursor-pointer transition-all ${
                        !notif.read
                          ? "bg-[#FF2D78]/5 hover:bg-[#FF2D78]/10"
                          : "hover:bg-[#12121E]/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                          style={{
                            background: `${getNotificationColor(notif.type)}15`,
                            border: `1px solid ${getNotificationColor(notif.type)}40`,
                          }}
                        >
                          {getNotificationIcon(notif.type)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-['Rajdhani'] font-semibold text-white text-sm">
                              {notif.title}
                            </h4>
                            {!notif.read && (
                              <div className="w-2 h-2 rounded-full bg-[#FF2D78] flex-shrink-0 mt-1"></div>
                            )}
                          </div>
                          <p className="text-[#7B7B9D] text-sm font-['Rajdhani'] mb-2 line-clamp-2">
                            {notif.message}
                          </p>
                          <span className="text-xs font-['Rajdhani'] text-[#4A4A6A]">
                            {getTimeAgo(notif.created_at)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
