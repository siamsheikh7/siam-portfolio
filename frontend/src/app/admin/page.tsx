"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderGit2, MessageCircle, Eye, Star, RefreshCw, ArrowUpRight } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface Project {
  _id: string;
  title: string;
  published: boolean;
  featured: boolean;
  homepage: boolean;
  stars: number;
  forks: number;
  vercelDeploymentStatus?: string;
}

interface Stats {
  totalProjects: number;
  publishedProjects: number;
  featuredProjects: number;
  totalConversations: number;
  unreadMessages: number;
}

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const projectData = await apiFetch<{ projects: Project[]; total: number }>("/projects");
      const projs = projectData.projects || [];
      setProjects(projs);

      const unread = await apiFetch<{ count: number }>("/chat/unread-count");
      setStats({
        totalProjects: projs.length,
        publishedProjects: projs.filter((p) => p.published).length,
        featuredProjects: projs.filter((p) => p.featured).length,
        totalConversations: 0,
        unreadMessages: unread.count,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
      console.error("Failed to load data:", err);
    } finally {
      setLoading(false);
    }
  }

  async function syncGitHub() {
    setSyncing(true);
    try {
      await apiFetch("/github/sync", { method: "POST" });
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "GitHub sync failed");
      console.error("GitHub sync failed:", err);
    } finally {
      setSyncing(false);
    }
  }

  async function syncVercel() {
    setSyncing(true);
    try {
      await apiFetch("/vercel/sync", { method: "POST" });
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Vercel sync failed");
      console.error("Vercel sync failed:", err);
    } finally {
      setSyncing(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded bg-[#E8E3E5] animate-pulse" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-white animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm text-red-700" role="alert">{error}</p>
        <button
          onClick={loadData}
          className="mt-4 rounded-lg bg-[#A52D50] px-4 py-2 text-sm font-semibold text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#351525]">Dashboard Overview</h1>
        <div className="flex gap-2">
          <button
            onClick={syncGitHub}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-xl border border-[#351525]/[0.12] bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-[#A52D50] disabled:opacity-50"
          >
            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
            Sync GitHub
          </button>
          <button
            onClick={syncVercel}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-xl border border-[#351525]/[0.12] bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-[#A52D50] disabled:opacity-50"
          >
            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
            Sync Vercel
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Projects", value: stats?.totalProjects || 0, icon: FolderGit2, color: "text-[#A52D50]" },
          { label: "Published", value: stats?.publishedProjects || 0, icon: Eye, color: "text-emerald-600" },
          { label: "Featured", value: stats?.featuredProjects || 0, icon: Star, color: "text-amber-500" },
          { label: "Unread Messages", value: stats?.unreadMessages || 0, icon: MessageCircle, color: "text-blue-600" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl border border-[#351525]/[0.09] bg-white p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#351525]/50">{stat.label}</span>
                <Icon size={18} className={stat.color} />
              </div>
              <p className="text-3xl font-bold text-[#351525]">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/projects"
          className="group rounded-2xl border border-[#351525]/[0.09] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-center gap-3 mb-2">
            <FolderGit2 size={20} className="text-[#A52D50]" />
            <h3 className="text-sm font-bold text-[#351525]">Manage Projects</h3>
          </div>
          <p className="text-xs text-[#351525]/50">Publish, feature, and edit projects</p>
          <ArrowUpRight size={14} className="mt-3 text-[#A52D50] opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>

        <Link
          href="/admin/chat"
          className="group rounded-2xl border border-[#351525]/[0.09] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-center gap-3 mb-2">
            <MessageCircle size={20} className="text-[#A52D50]" />
            <h3 className="text-sm font-bold text-[#351525]">Chat Inbox</h3>
          </div>
          <p className="text-xs text-[#351525]/50">Reply to visitor messages</p>
          <ArrowUpRight size={14} className="mt-3 text-[#A52D50] opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>

        <Link
          href="/projects"
          target="_blank"
          className="group rounded-2xl border border-[#351525]/[0.09] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-center gap-3 mb-2">
            <ArrowUpRight size={20} className="text-[#A52D50]" />
            <h3 className="text-sm font-bold text-[#351525]">View Site</h3>
          </div>
          <p className="text-xs text-[#351525]/50">Open public portfolio</p>
        </Link>
      </div>

      {/* Recent Projects */}
      <div className="rounded-2xl border border-[#351525]/[0.09] bg-white">
        <div className="flex items-center justify-between border-b border-[#351525]/[0.08] px-6 py-4">
          <h2 className="text-sm font-bold text-[#351525]">Recent Projects</h2>
          <Link href="/admin/projects" className="text-xs font-semibold text-[#A52D50] hover:underline">
            View All
          </Link>
        </div>
        <div className="divide-y divide-[#351525]/[0.05]">
          {projects.slice(0, 5).map((project) => (
            <div key={project._id} className="flex items-center justify-between px-6 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A52D50]/[0.08] text-[#A52D50]">
                  <FolderGit2 size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#351525]">{project.title}</p>
                  <p className="text-[10px] text-[#351525]/40">
                    {project.stars} stars · {project.forks} forks
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {project.published && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                    Published
                  </span>
                )}
                {project.featured && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold text-amber-700">
                    Featured
                  </span>
                )}
                {project.homepage && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-700">
                    Homepage
                  </span>
                )}
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <div className="px-6 py-8 text-center text-sm text-[#351525]/50">
              No projects yet. Sync GitHub to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
