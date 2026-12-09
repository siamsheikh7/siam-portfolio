"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface Experience {
  _id: string;
  title: string;
  company: string;
  type: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  technologies: string[];
  highlights: string[];
}

export default function ExperiencePageClient() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch<Experience[]>("/experience?published=true");
        setExperiences(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load experience");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-20 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#D77A96]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#D77A96]">Experience</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Professional Journey
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            My career path, key projects, and the experiences that shaped my skills.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        {loading ? (
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-white/50 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-red-500" role="alert">{error}</p>
            <p className="mt-2 text-sm text-[#351525]/50">
              Check the backend service and MongoDB connection.
            </p>
          </div>
        ) : experiences.length === 0 ? (
          <div className="py-20 text-center">
            <Briefcase size={48} className="mx-auto mb-4 text-[#A52D50]/30" />
            <p className="text-lg font-semibold text-[#351525]/50">No experience entries yet</p>
            <p className="mt-2 text-sm text-[#351525]/40">
              Experience data will appear here once added via the admin dashboard.
            </p>
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#A52D50]/20" />
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp._id} className="relative pl-16">
                  <div className="absolute left-4 top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A52D50] bg-white">
                    <div className="h-2 w-2 rounded-full bg-[#A52D50]" />
                  </div>
                  <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#351525]">{exp.title}</h3>
                        <p className="text-sm font-medium text-[#A52D50]">{exp.company}</p>
                        {exp.location && (
                          <p className="text-xs text-[#351525]/50 mt-0.5">{exp.location}</p>
                        )}
                      </div>
                      <div className="mt-2 sm:mt-0 flex items-center gap-1.5 text-xs text-[#351525]/50">
                        <Calendar size={12} />
                        {new Date(exp.startDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                        {" — "}
                        {exp.current ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString("en-US", { year: "numeric", month: "short" }) : "—"}
                      </div>
                    </div>
                    <p className="text-sm leading-7 text-[#351525]/70 mb-4">{exp.description}</p>
                    {exp.highlights.length > 0 && (
                      <ul className="mb-4 space-y-1.5">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[#351525]/70">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A52D50]" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[9px] font-medium text-[#351525]/65 border border-[#351525]/[0.09]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 text-center">
        <h2 className="text-2xl font-bold text-[#351525] mb-4">Want to collaborate?</h2>
        <p className="text-sm text-[#351525]/60 mb-6 max-w-lg mx-auto">
          I&apos;m always open to new opportunities and interesting projects.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-[#A52D50] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#8E2343]"
        >
          Get In Touch <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
