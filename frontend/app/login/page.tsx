"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/");
    }
    setLoading(false);
  };

  const handleOAuthLogin = (provider: string) => {
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0A0A0F]">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF2D78]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00F5FF]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Login Card */}
      <div className="cyber-card p-8 md:p-12 w-full max-w-md relative z-10 border-[#FF2D78]/30">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block relative">
            <h1 className="text-5xl font-['Orbitron'] font-black mb-2">
              <span className="text-[#FF2D78] text-glow-pink">C</span>
              <span className="text-white">areer</span>
              <span className="text-[#FF2D78] text-glow-pink">P</span>
              <span className="text-white">ilot</span>
            </h1>
            <div className="absolute -inset-4 bg-gradient-to-r from-[#FF2D78]/20 via-[#00F5FF]/20 to-[#BF00FF]/20 blur-2xl -z-10"></div>
          </div>
          <p className="text-[#7B7B9D] font-['Rajdhani'] text-lg mt-2">
            Your Agentic Career Co-pilot
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#FF2D78]/50 to-transparent mb-8"></div>

        {/* OAuth Buttons */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => handleOAuthLogin("google")}
            className="w-full px-6 py-3 bg-white text-black font-['Rajdhani'] font-semibold rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-3 group"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <button
            onClick={() => handleOAuthLogin("github")}
            className="w-full px-6 py-3 bg-[#24292e] text-white font-['Rajdhani'] font-semibold rounded-lg hover:bg-[#2f363d] transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Continue with GitHub
          </button>
        </div>

        {/* OR Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#4A4A6A]"></div>
          <span className="text-[#7B7B9D] font-['Rajdhani'] text-sm uppercase tracking-widest">Or</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#4A4A6A]"></div>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleCredentialsLogin} className="space-y-4">
          <div>
            <label className="block text-[#7B7B9D] text-sm font-['Rajdhani'] font-medium mb-2 uppercase tracking-wide">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-[#0D0D15] border border-[#FF2D78]/20 focus:border-[#00F5FF] focus:ring-2 focus:ring-[#00F5FF]/20 text-white font-['Rajdhani'] transition-all outline-none"
              placeholder="pilot@careerpilot.ai"
            />
          </div>

          <div>
            <label className="block text-[#7B7B9D] text-sm font-['Rajdhani'] font-medium mb-2 uppercase tracking-wide">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-[#0D0D15] border border-[#FF2D78]/20 focus:border-[#00F5FF] focus:ring-2 focus:ring-[#00F5FF]/20 text-white font-['Rajdhani'] transition-all outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 btn-primary rounded-lg font-['Rajdhani'] font-bold text-lg uppercase tracking-wide disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="text-center mt-6 text-[#7B7B9D] font-['Rajdhani']">
          Don't have an account?{" "}
          <button className="text-[#00F5FF] hover:text-[#00F5FF]/80 font-semibold transition-colors">
            Sign up
          </button>
        </p>

        {/* Decorative Corner Elements */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF2D78]/30 rounded-tl-2xl"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#00F5FF]/30 rounded-br-2xl"></div>
      </div>

      {/* Version Badge */}
      <div className="fixed bottom-4 right-4 cyber-badge">
        <span className="text-[#00F5FF]">v2.0.0</span>
      </div>
    </div>
  );
}
