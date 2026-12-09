"use client";

import { useEffect, useState } from "react";
import { Star, Home, Edit3, GitBranch, ExternalLink, RefreshCw, Search, Check, X, FolderGit2 } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  featured: boolean;
  published: boolean;
  homepage: boolean;
  stars: number;
  forks: number;
  vercelDeploymentStatus?: string;
  customTitle?: string;
  customDescription?: string;
  customCategory?: string;
  customTechnologies?: string[];
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Project>>({});
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<{ projects: Project[]; total: number }>("/projects");
      setProjects(data.projects || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
      console.error("Failed to load projects:", err);
    } finally {
      setLoading(false);
    }
  }

  async function syncAll() {
    setSyncing(true);
    try {
      await apiFetch("/github/sync", { method: "POST" });
      await apiFetch("/vercel/sync", { method: "POST" });
      await loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Project sync failed");
      console.error("Sync failed:", err);
    } finally {
      setSyncing(false);
    }
  }

  async function togglePublish(project: Project) {
    try {
      await apiFetch(`/projects/${project._id}/publish`, {
        method: "PATCH",
        body: JSON.stringify({ published: !project.published }),
      });
      loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update project");
      console.error("Failed to toggle publish:", err);
    }
  }

  async function toggleFeatured(project: Project) {
    try {
      await apiFetch(`/projects/${project._id}/featured`, {
        method: "PATCH",
        body: JSON.stringify({ featured: !project.featured }),
      });
      loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update project");
      console.error("Failed to toggle featured:", err);
    }
  }

  async function toggleHomepage(project: Project) {
    try {
      await apiFetch(`/projects/${project._id}/homepage`, {
        method: "PATCH",
        body: JSON.stringify({ homepage: !project.homepage }),
      });
      loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update project");
      console.error("Failed to toggle homepage:", err);
    }
  }

  async function saveEdit(project: Project) {
    try {
      await apiFetch(`/projects/${project._id}`, {
        method: "PUT",
        body: JSON.stringify(editForm),
      });
      setEditingId(null);
      setEditForm({});
      loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project");
      console.error("Failed to save:", err);
    }
  }

  function startEdit(project: Project) {
    setEditingId(project._id);
    setEditForm({
      customTitle: project.customTitle || project.title,
      customDescription: project.customDescription || project.description,
      customCategory: project.customCategory || project.category,
      customTechnologies: project.customTechnologies || project.technologies,
    });
  }

  const filtered = projects.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-20 rounded-2xl bg-white animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#351525]">Project Management</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#351525]/40" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border border-[#351525]/[0.12] bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#A52D50]"
            />
          </div>
          <button
            onClick={syncAll}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A52D50] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8E2343] disabled:opacity-50"
          >
            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
            Sync All
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          <span>{error}</span>
          <button onClick={loadProjects} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((project) => (
          <div key={project._id} className="rounded-2xl border border-[#351525]/[0.09] bg-white p-5">
            {editingId === project._id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editForm.customTitle || ""}
                  onChange={(e) => setEditForm({ ...editForm, customTitle: e.target.value })}
                  placeholder="Custom Title"
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2 text-sm outline-none focus:border-[#A52D50]"
                />
                <textarea
                  value={editForm.customDescription || ""}
                  onChange={(e) => setEditForm({ ...editForm, customDescription: e.target.value })}
                  placeholder="Custom Description"
                  rows={3}
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2 text-sm outline-none focus:border-[#A52D50]"
                />
                <input
                  type="text"
                  value={editForm.customCategory || ""}
                  onChange={(e) => setEditForm({ ...editForm, customCategory: e.target.value })}
                  placeholder="Custom Category"
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2 text-sm outline-none focus:border-[#A52D50]"
                />
                <input
                  type="text"
                  value={(editForm.customTechnologies || []).join(", ")}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      customTechnologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                    })
                  }
                  placeholder="Custom Technologies (comma-separated)"
                  className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2 text-sm outline-none focus:border-[#A52D50]"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(project)}
                    className="rounded-xl bg-[#A52D50] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8E2343]"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null);
                      setEditForm({});
                    }}
                    className="rounded-xl border border-[#351525]/[0.12] px-4 py-2 text-sm font-medium text-[#351525]/60 hover:bg-[#F5F5F5]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/[0.08] text-[#A52D50]">
                    <FolderGit2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#351525] truncate">
                      {project.customTitle || project.title}
                    </p>
                    <p className="text-[10px] text-[#351525]/40">
                      {project.category} · {project.stars}★ · {project.forks} forks
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Publish Toggle */}
                  <button
                    onClick={() => togglePublish(project)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold transition-colors ${
                      project.published
                        ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {project.published ? <Check size={12} /> : <X size={12} />}
                    {project.published ? "Published" : "Draft"}
                  </button>

                  {/* Featured Toggle */}
                  <button
                    onClick={() => toggleFeatured(project)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold transition-colors ${
                      project.featured
                        ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    <Star size={12} />
                    Featured
                  </button>

                  {/* Homepage Toggle */}
                  <button
                    onClick={() => toggleHomepage(project)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold transition-colors ${
                      project.homepage
                        ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    <Home size={12} />
                    Homepage
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() => startEdit(project)}
                    className="rounded-full p-2 text-[#351525]/50 hover:bg-[#F5F5F5] hover:text-[#A52D50]"
                    title="Edit"
                  >
                    <Edit3 size={14} />
                  </button>

                  {/* Links */}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-2 text-[#351525]/50 hover:bg-[#F5F5F5] hover:text-[#A52D50]"
                    >
                      <GitBranch size={14} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-2 text-[#351525]/50 hover:bg-[#F5F5F5] hover:text-[#A52D50]"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && !error && (
          <div className="py-12 text-center text-sm text-[#351525]/50">
            No projects found. Sync GitHub to get started.
          </div>
        )}
      </div>
    </div>
  );
}
