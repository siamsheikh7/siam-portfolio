"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  GitBranch,
  ExternalLink,
  CheckCircle2,
  Layers3,
  Star,
  GitFork,
  Calendar,
  Code2,
} from "lucide-react";
import { Project } from "@/types/project";
import { apiFetch } from "@/lib/utils/api";

interface ProjectDetailClientProps {
  slug: string;
}

export default function ProjectDetailClient({ slug }: ProjectDetailClientProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [related, setRelated] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProject() {
      try {
        setLoading(true);
        const proj = await apiFetch<Project>(`/projects/slug/${slug}`);
        setProject(proj);

        const rel = await apiFetch<Project[]>(`/projects/related/${slug}?limit=3`);
        setRelated(rel);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load project");
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F5F5F5]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
          <div className="h-96 rounded-2xl bg-white/50 animate-pulse" />
        </div>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-red-500" role="alert">
            {error || "Project not found"}
          </p>
          <Link href="/projects" className="mt-4 inline-block text-[#A52D50] underline">
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const title = project.customTitle || project.title;
  const description = project.customDescription || project.description;
  const technologies = project.customTechnologies || project.technologies;
  const category = project.customCategory || project.category;

  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-16 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white mb-6"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px]">
              {category}
            </span>
            {project.vercelDeploymentStatus === "ready" && (
              <span className="rounded-full bg-emerald-500/80 px-3 py-1 text-[10px] font-bold">
                Live
              </span>
            )}
            {project.featured && (
              <span className="rounded-full bg-[#D77A96]/80 px-3 py-1 text-[10px] font-bold">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/70 sm:text-lg">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:-translate-y-0.5"
              >
                <GitBranch size={16} />
                View Source
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <ExternalLink size={16} />
                Live Demo
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>

          {/* Metadata */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
            {project.stars > 0 && (
              <span className="flex items-center gap-1.5">
                <Star size={14} /> {project.stars} stars
              </span>
            )}
            {project.forks > 0 && (
              <span className="flex items-center gap-1.5">
                <GitFork size={14} /> {project.forks} forks
              </span>
            )}
            {project.language && (
              <span className="flex items-center gap-1.5">
                <Code2 size={14} /> {project.language}
              </span>
            )}
            {project.lastUpdated && (
              <span className="flex items-center gap-1.5">
                <Calendar size={14} /> Updated {new Date(project.lastUpdated).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          {/* Main */}
          <div className="space-y-8">
            {/* Preview Image */}
            {project.thumbnail && (
              <div className="overflow-hidden rounded-2xl border border-[#351525]/[0.09] bg-white">
                <img
                  src={project.thumbnail}
                  alt={title}
                  className="w-full object-cover"
                />
              </div>
            )}

            {/* Description */}
            <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
              <h2 className="text-xl font-bold text-[#351525] mb-4">About this project</h2>
              <p className="text-sm leading-7 text-[#351525]/70 whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Key Features */}
            <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
              <h2 className="text-xl font-bold text-[#351525] mb-4">Key Features</h2>
              <ul className="space-y-3">
                {[
                  "Responsive design across all devices",
                  "Clean and maintainable codebase",
                  "Performance optimized",
                  "Modern UI with smooth animations",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#351525]/70">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#A52D50]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
              <h2 className="text-xl font-bold text-[#351525] mb-4">Technology Stack</h2>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#A52D50]/20 bg-[#A52D50]/[0.06] px-3 py-1.5 text-xs font-medium text-[#351525]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Project Info */}
            <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-[1.5px] text-[#A52D50] mb-4">
                Project Info
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#351525]/50">Category</span>
                  <span className="font-medium">{category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#351525]/50">Status</span>
                  <span className="font-medium">
                    {project.vercelDeploymentStatus === "ready" ? "Live" : "In Development"}
                  </span>
                </div>
                {project.defaultBranch && (
                  <div className="flex justify-between">
                    <span className="text-[#351525]/50">Branch</span>
                    <span className="font-medium">{project.defaultBranch}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Links */}
            <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-[1.5px] text-[#A52D50] mb-4">
                Links
              </h3>
              <div className="space-y-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-[#351525]/[0.09] px-4 py-2.5 text-sm font-medium transition-all hover:border-[#A52D50] hover:bg-[#A52D50]/[0.04]"
                  >
                    <GitBranch size={16} className="text-[#A52D50]" />
                    GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-[#351525]/[0.09] px-4 py-2.5 text-sm font-medium transition-all hover:border-[#A52D50] hover:bg-[#A52D50]/[0.04]"
                  >
                    <ExternalLink size={16} className="text-[#A52D50]" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex items-center gap-2">
              <Layers3 size={18} className="text-[#A52D50]" />
              <h2 className="text-2xl font-bold text-[#351525]">Related Projects</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((proj) => (
                <Link
                  key={proj._id}
                  href={`/projects/${proj.slug}`}
                  className="group rounded-2xl border border-[#351525]/[0.09] bg-white p-4 transition-all hover:-translate-y-1 hover:border-[#A52D50]/30 hover:shadow-md"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-[9px] font-bold uppercase text-[#A52D50]">
                      {proj.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#351525] group-hover:text-[#A52D50]">
                    {proj.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#351525]/60">
                    {proj.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {proj.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[8px] font-medium text-[#351525]/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
