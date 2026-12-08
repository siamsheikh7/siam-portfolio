"use client";

import { useEffect, useState } from "react";
import { Code2, Server, Database, Palette, Wrench, Layers3, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface Skill {
  _id: string;
  name: string;
  category: string;
  level: number;
  icon?: string;
  published: boolean;
  order: number;
}

const categoryConfig: Record<string, { label: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = {
  frontend: { label: "Frontend", icon: Code2 },
  backend: { label: "Backend", icon: Server },
  language: { label: "Languages", icon: Code2 },
  database: { label: "Databases", icon: Database },
  cms: { label: "CMS & E-Commerce", icon: Palette },
  tool: { label: "Tools & Platforms", icon: Wrench },
  design: { label: "Design", icon: Palette },
};

const fallbackSkills: Skill[] = [
  { _id: "1", name: "React", category: "frontend", level: 90, published: true, order: 1 },
  { _id: "2", name: "Next.js", category: "frontend", level: 85, published: true, order: 2 },
  { _id: "3", name: "TypeScript", category: "language", level: 80, published: true, order: 3 },
  { _id: "4", name: "JavaScript", category: "language", level: 90, published: true, order: 4 },
  { _id: "5", name: "Node.js", category: "backend", level: 85, published: true, order: 5 },
  { _id: "6", name: "Express", category: "backend", level: 80, published: true, order: 6 },
  { _id: "7", name: "MongoDB", category: "database", level: 80, published: true, order: 7 },
  { _id: "8", name: "PostgreSQL", category: "database", level: 70, published: true, order: 8 },
  { _id: "9", name: "Tailwind CSS", category: "frontend", level: 90, published: true, order: 9 },
  { _id: "10", name: "Git", category: "tool", level: 85, published: true, order: 10 },
  { _id: "11", name: "Figma", category: "design", level: 75, published: true, order: 11 },
  { _id: "12", name: "WordPress", category: "cms", level: 70, published: true, order: 12 },
];

export default function SkillsPageClient() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch<Skill[]>("/skills?published=true");
        setSkills(data.length ? data : fallbackSkills);
      } catch {
        setSkills(fallbackSkills);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-20 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#D77A96]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#D77A96]">Expertise</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Skills & Technologies</h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            The tools and technologies I use to build modern digital experiences.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-white/50 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(grouped).map(([category, items]) => {
              const config = categoryConfig[category] || { label: category, icon: Layers3 };
              const Icon = config.icon;
              return (
                <div
                  key={category}
                  className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6 transition-all hover:shadow-md"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/[0.08] text-[#A52D50]">
                      <Icon size={20} />
                    </div>
                    <h2 className="text-lg font-bold text-[#351525]">{config.label}</h2>
                  </div>
                  <div className="space-y-3">
                    {items.map((skill) => (
                      <div key={skill._id}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-[#351525]">{skill.name}</span>
                          <span className="text-xs text-[#351525]/50">{skill.level}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F5F5F5]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#A52D50] to-[#D77A96] transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
