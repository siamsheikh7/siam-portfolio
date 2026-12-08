"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await apiFetch<{ user: { id: string; name: string; email: string; role: string }; token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("admin_token", result.token);
      localStorage.setItem("admin_user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("admin-user-change"));
      router.push("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={20} className="text-[#A52D50]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A52D50]">Admin Portal</span>
          </div>
          <h1 className="text-3xl font-bold text-[#351525]">Welcome Back</h1>
          <p className="mt-2 text-sm text-[#351525]/60">Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleLogin} className="rounded-2xl border border-[#351525]/[0.09] bg-white p-8 shadow-[0_8px_30px_rgba(53,21,37,0.06)]">
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#351525]/70 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#351525]/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-[#A52D50] focus:ring-2 focus:ring-[#A52D50]/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#351525]/70 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#351525]/40" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] py-3 pl-10 pr-10 text-sm outline-none transition-all focus:border-[#A52D50] focus:ring-2 focus:ring-[#A52D50]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#351525]/40 hover:text-[#A52D50]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-[#A52D50] py-3 text-sm font-semibold text-white transition-all hover:bg-[#8E2343] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#351525]/40">
          First time? Register via API: POST /api/v1/auth/register
        </p>
      </div>
    </div>
  );
}
