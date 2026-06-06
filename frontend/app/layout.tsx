import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import NotificationBell from "@/components/NotificationBell";
import SessionProvider from "@/components/SessionProvider";

export const metadata: Metadata = {
  title: "CareerPilot - AI Career Co-Pilot",
  description: "Your intelligent career management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;500;600&family=Share+Tech+Mono&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SessionProvider>
          <Sidebar />
          {/* Top Navbar */}
          <div className="fixed top-4 right-4 z-40 md:ml-16">
            <NotificationBell />
          </div>
          <div className="md:ml-16 pb-20 md:pb-0">{children}</div>
        </SessionProvider>
      </body>
    </html>
  );
}
