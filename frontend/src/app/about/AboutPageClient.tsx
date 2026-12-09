"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Layers3, Sparkles, Users, Zap } from "lucide-react";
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

export default function AboutPageClient() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [experienceError, setExperienceError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch<Experience[]>("/experience?published=true");
        setExperiences(data);
      } catch (err) {
        setExperienceError(
          err instanceof Error ? err.message : "Failed to load experience"
        );
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-20 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#D77A96]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#D77A96]">About Me</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Turning Ideas Into
            <span className="block text-[#D77A96]">Digital Reality</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            I&apos;m a creative full-stack developer with 5+ years of experience building modern, responsive, and meaningful digital experiences.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-[#351525] mb-4">Who I Am</h2>
            <p className="text-sm leading-7 text-[#351525]/70 mb-4">
              I&apos;m a creative web developer passionate about building modern, responsive, and meaningful digital experiences. From designing beautiful interfaces to developing powerful backend systems, I enjoy every step of turning an idea into something people can actually use.
            </p>
            <p className="text-sm leading-7 text-[#351525]/70 mb-4">
              With over 5 years of experience in the industry, I&apos;ve worked on a wide range of projects — from AI-powered platforms to e-commerce solutions. My approach combines clean code, thoughtful design, and modern technology to deliver products that make a real impact.
            </p>
            <p className="text-sm leading-7 text-[#351525]/70">
              I believe in building software that is not only functional but also delightful to use. Every project is an opportunity to create something meaningful.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Code2, label: "Clean Code", desc: "Writing maintainable, scalable solutions" },
              { icon: Layers3, label: "Creative Solutions", desc: "Design meets technology" },
              { icon: Users, label: "Client-Focused", desc: "Building for real users" },
              { icon: Zap, label: "Performance", desc: "Fast, optimized experiences" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="rounded-2xl border border-[#351525]/[0.09] bg-white p-5 transition-all hover:shadow-md">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/[0.08] text-[#A52D50]">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-[#351525]">{item.label}</h3>
                  <p className="mt-1 text-xs text-[#351525]/50">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      {experiences.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-[#351525] mb-8">Professional Journey</h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp._id} className="rounded-2xl border border-[#351525]/[0.09] bg-[#F5F5F5] p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#351525]">{exp.title}</h3>
                      <p className="text-sm text-[#A52D50] font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs text-[#351525]/50">
                      {new Date(exp.startDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      {" — "}
                      {exp.current ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString("en-US", { year: "numeric", month: "short" }) : "—"}
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-[#351525]/70 mb-3">{exp.description}</p>
                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="rounded-full bg-white px-2.5 py-1 text-[9px] font-medium text-[#351525]/65 border border-[#351525]/[0.09]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {experienceError && (
        <p className="mx-auto max-w-[1200px] px-5 py-4 text-center text-sm text-red-600 sm:px-8" role="alert">
          Experience data could not be loaded: {experienceError}
        </p>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 text-center">
        <h2 className="text-2xl font-bold text-[#351525] mb-4">Let&apos;s Work Together</h2>
        <p className="text-sm text-[#351525]/60 mb-6 max-w-lg mx-auto">
          I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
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
