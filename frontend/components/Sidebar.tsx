"use client";

import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { href: "/", icon: "⚡", label: "Dashboard" },
    { href: "/chat", icon: "💬", label: "AI Assistant" },
    { href: "/jobs", icon: "🔍", label: "Job Hunter" },
    { href: "/tracker", icon: "📊", label: "Tracker" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-16 bg-[#0D0D15] border-r border-[#FF2D78]/20 flex-col items-center py-6 z-50">
        {/* Logo */}
        <Link href="/" className="mb-8 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF2D78] to-[#BF00FF] flex items-center justify-center text-2xl font-['Orbitron'] font-black text-white neon-flicker shadow-lg shadow-[#FF2D78]/40">
            <span className="text-glow-pink">C</span>
          </div>
        </Link>

        {/* Nav Items */}
        <nav className="flex-1 flex flex-col gap-3 w-full px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  group relative w-12 h-12 rounded-xl flex items-center justify-center text-2xl
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#FF2D78]/15 text-white shadow-lg shadow-[#FF2D78]/20"
                      : "text-[#7B7B9D] hover:text-[#00F5FF] hover:bg-[#00F5FF]/5"
                  }
                `}
                title={item.label}
              >
                {isActive && (
                  <div className="absolute left-0 w-1 h-8 bg-[#FF2D78] rounded-r-full shadow-lg shadow-[#FF2D78]/50"></div>
                )}
                <span className={isActive ? "text-glow-pink" : ""}>{item.icon}</span>
                
                {/* Tooltip */}
                <div className="absolute left-16 ml-2 px-3 py-2 bg-[#12121E] border border-[#FF2D78]/30 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  <span className="text-sm font-['Rajdhani'] font-medium text-white">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="flex flex-col items-center gap-3">
          {session?.user && (
            <>
              <div 
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF2D78]/20 to-[#00F5FF]/20 border-2 border-[#FF2D78]/40 flex items-center justify-center overflow-hidden group cursor-pointer"
                title={session.user.name || session.user.email || "User"}
              >
                {session.user.image ? (
                  <img 
                    src={session.user.image} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl">👤</span>
                )}
                
                {/* User Info Tooltip */}
                <div className="absolute left-16 ml-2 px-3 py-2 bg-[#12121E] border border-[#FF2D78]/30 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  <span className="text-sm font-['Rajdhani'] font-medium text-white block">
                    {session.user.name || session.user.email}
                  </span>
                </div>
              </div>

              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-12 h-12 rounded-xl bg-[#FF3131]/10 border border-[#FF3131]/30 flex items-center justify-center text-xl hover:bg-[#FF3131]/20 hover:border-[#FF3131]/50 transition-all group"
                title="Logout"
              >
                <span>🚪</span>
                
                {/* Logout Tooltip */}
                <div className="absolute left-16 ml-2 px-3 py-2 bg-[#12121E] border border-[#FF3131]/30 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  <span className="text-sm font-['Rajdhani'] font-medium text-[#FF3131]">Logout</span>
                </div>
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0D0D15] border-t border-[#FF2D78]/20 flex items-center justify-around px-4 z-50">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                relative flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl
                transition-all duration-200
                ${
                  isActive
                    ? "text-white"
                    : "text-[#7B7B9D]"
                }
              `}
            >
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#FF2D78] rounded-b-full shadow-lg shadow-[#FF2D78]/50"></div>
              )}
              <span className={`text-2xl ${isActive ? "text-glow-pink scale-110" : ""}`}>{item.icon}</span>
              <span className={`text-xs font-['Rajdhani'] font-medium uppercase ${isActive ? "text-[#FF2D78]" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
