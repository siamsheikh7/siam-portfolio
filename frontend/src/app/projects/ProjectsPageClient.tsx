"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, Grid3x3, List, ArrowUpRight, GitBranch, ExternalLink, Sparkles } from "lucide-react";
import { Project, ProjectFilters } from "@/types/project";
import { apiFetch } from "@/lib/utils/api";

const CATEGORIES = ["All", "Full-Stack", "Frontend", "Backend", "AI / ML", "E-Commerce", "Mobile", "Other"];

const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "stars", label: "Most Stars" },
  { value: "name", label: "Name (A-Z)" },
];

export default function ProjectsPageClient() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true);
        const data = await apiFetch<Project[]>("/projects?published=true");
        setProjects(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load projects");
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Sort
    switch (sortBy) {
      case "stars":
        result.sort((a, b) => b.stars - a.stars);
        break;
      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "latest":
      default:
        result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
    }

    return result;
  }, [projects, searchQuery, selectedCategory, sortBy]);

  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-20 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#D77A96]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#D77A96]">
              My Work
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Projects & Experiments
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            A collection of projects I've built — from AI platforms to web applications. Each one represents a journey of learning and problem-solving.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[82px] z-40 border-b border-[#351525]/[0.08] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-[1200px] px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#351525]/40" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-[#351525]/[0.12] bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition-all focus:border-[#A52D50] focus:ring-2 focus:ring-[#A52D50]/10"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? "bg-[#A52D50] text-white shadow-[0_4px_15px_rgba(165,45,80,0.2)]"
                      : "bg-[#F5F5F5] text-[#351525]/70 hover:bg-[#D49AAA]/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort + View */}
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-[#351525]/[0.12] bg-white px-4 py-2 text-xs font-semibold outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <div className="flex rounded-full border border-[#351525]/[0.12] bg-white p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-full p-1.5 ${viewMode === "grid" ? "bg-[#A52D50] text-white" : "text-[#351525]/50"}`}
                >
                  <Grid3x3 size={14} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`rounded-full p-1.5 ${viewMode === "list" ? "bg-[#A52D50] text-white" : "text-[#351525]/50"}`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-white/50 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-red-500">{error}</p>
            <p className="mt-2 text-sm text-[#351525]/50">
              Make sure the backend server is running on port 5000.
            </p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold">No projects found</p>
            <p className="mt-2 text-sm text-[#351525]/50">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredProjects.map((project) => (
              <ProjectListItem key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#351525]/[0.09] bg-white/75 transition-all duration-500 hover:-translate-y-1 hover:border-[#A52D50]/30 hover:shadow-[0_16px_35px_rgba(53,21,37,0.09)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E8E3E5]">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#A52D50]/10 to-[#D49AAA]/20">
            <span className="text-4xl font-bold text-[#A52D50]/30">{project.title.charAt(0)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#21151D]/40 via-transparent to-transparent" />

        {project.vercelDeploymentStatus === "ready" && (
          <span className="absolute top-3 left-3 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[9px] font-bold text-white backdrop-blur-md">
            Live
          </span>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 rounded-full bg-[#A52D50]/90 px-2.5 py-1 text-[9px] font-bold text-white backdrop-blur-md">
            Featured
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#A52D50]">
            {project.category}
          </span>
          {(project.stars > 0 || project.forks > 0) && (
            <span className="text-[9px] text-[#351525]/40">
              {project.stars} stars · {project.forks} forks
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold tracking-tight text-[#351525] transition-colors group-hover:text-[#A52D50]">
          {project.customTitle || project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#351525]/60">
          {project.customDescription || project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {(project.customTechnologies || project.technologies).slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#351525]/[0.09] bg-[#F5F5F5] px-2 py-0.5 text-[8px] font-medium text-[#351525]/65"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#351525]/[0.08] pt-3">
          <Link
            href={`/projects/${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#351525] transition-colors hover:text-[#A52D50]"
          >
            View Details
            <ArrowUpRight size={11} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#351525]/10 text-[#351525]/65 transition-all hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
              >
                <GitBranch size={12} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#351525]/10 text-[#351525]/65 transition-all hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
              >
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectListItem({ project }: { project: Project }) {
  return (
    <article className="group flex items-center gap-4 rounded-2xl border border-[#351525]/[0.09] bg-white/75 p-4 transition-all hover:border-[#A52D50]/30 hover:shadow-md">
      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#E8E3E5]">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#A52D50]/10 to-[#D49AAA]/20">
            <span className="text-xl font-bold text-[#A52D50]/30">{project.title.charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[#351525] group-hover:text-[#A52D50]">
            {project.customTitle || project.title}
          </h3>
          <span className="text-[8px] font-bold uppercase text-[#A52D50]">{project.category}</span>
        </div>
        <p className="mt-1 line-clamp-1 text-xs text-[#351525]/60">
          {project.customDescription || project.description}
        </p>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="shrink-0 rounded-full bg-[#A52D50] px-4 py-2 text-[10px] font-semibold text-white transition-all hover:bg-[#8E2343]"
      >
        View
      </Link>
    </article>
  );
}
