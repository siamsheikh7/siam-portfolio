
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "AI PLATFORM",
    title: "AI MarketPlace",
    description:
      "An AI-powered marketplace bringing intelligent tools, automation and modern digital experiences together.",
    image: "/images/projects/ai-marketplace.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "02",
    category: "HEALTHCARE AI",
    title: "NephroAI",
    description:
      "An intelligent CKD research and decision support platform powered by machine learning and medical knowledge retrieval.",
    image: "/images/projects/nephroai.png",
    technologies: ["React", "FastAPI", "Python", "ML"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "03",
    category: "AI NEWS PLATFORM",
    title: "AI NewsPortal",
    description:
      "A modern AI-powered news platform designed for smarter content discovery and personalized reading.",
    image: "/images/projects/ai-newsportal.png",
    technologies: ["Next.js", "TypeScript", "AI", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "04",
    category: "MOBILE APPLICATION",
    title: "Bazar App",
    description:
      "A modern grocery shopping application with a clean interface and convenient product browsing experience.",
    image: "/images/projects/bazar-app.png",
    technologies: ["Flutter", "Dart", "Firebase", "UI Design"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "05",
    category: "PERSONAL PORTFOLIO",
    title: "Portfolio Website",
    description:
      "A creative developer portfolio showcasing projects, skills and professional experience through modern design.",
    image: "/images/projects/portfolio.png",
    technologies: ["Next.js", "React", "Tailwind", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "06",
    category: "WEB DEVELOPMENT",
    title: "E-Commerce Website",
    description:
      "A responsive e-commerce experience with intuitive product discovery and a modern shopping interface.",
    image: "/images/projects/ecommerce.png",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.58 10.58 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.24-5.11 5.51.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F5F5F5] py-20 text-[#351525] sm:py-24 lg:py-28"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#A52D50]/[0.055] blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#D49AAA]/[0.12] blur-[120px]" />
        <div className="projects-grid absolute inset-0 opacity-[0.035]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-7 lg:px-10">
        {/* SECTION HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={14} className="text-[#A52D50]" />

              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A52D50]">
                Selected Works
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-1.8px] text-[#351525] sm:text-5xl lg:text-[58px]">
              Ideas into
              <span className="block text-[#A52D50]">
                Experiences.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#351525]/60">
              A selection of projects where creativity, technology and
              thoughtful engineering come together to create meaningful
              digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-4 md:pb-2">
            <div className="h-11 w-px bg-[#A52D50]/25" />

            <div>
              <p className="text-3xl font-semibold tracking-tight text-[#351525]">
                06<span className="text-[#A52D50]">+</span>
              </p>

              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#351525]/45">
                Featured Projects
              </p>
            </div>
          </div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="project-card group relative overflow-hidden rounded-[16px] border border-[#351525]/[0.09] bg-white/75 transition-all duration-500 hover:-translate-y-1 hover:border-[#A52D50]/30 hover:bg-white hover:shadow-[0_16px_35px_rgba(53,21,37,0.09)]"
            >
              {/* IMAGE PREVIEW */}
              <div className="project-image relative m-2 aspect-[1.8/1] overflow-hidden rounded-[11px] bg-[#E8E3E5]">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#21151D]/25 via-transparent to-transparent opacity-70" />

                <span className="absolute left-2.5 top-2.5 rounded-full border border-white/30 bg-[#21151D]/45 px-2 py-1 text-[7px] font-bold tracking-[1.2px] text-white backdrop-blur-md">
                  PROJECT {project.number}
                </span>

                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview ${project.title}`}
                  className="absolute bottom-2.5 right-2.5 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-white/90 text-[#351525] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#A52D50] hover:text-white"
                >
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {/* PROJECT DETAILS */}
              <div className="px-3.5 pb-3.5 pt-1.5 sm:px-4 sm:pb-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[7px] font-bold uppercase tracking-[1.5px] text-[#A52D50]">
                    {project.category}
                  </span>

                  <span className="flex items-center gap-1 text-[7px] font-medium text-[#351525]/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A52D50]" />
                    Featured Work
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-semibold tracking-tight text-[#351525] transition-colors duration-300 group-hover:text-[#A52D50] sm:text-[17px]">
                    {project.title}
                  </h3>

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#A52D50]/15 text-[#A52D50] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#A52D50] group-hover:bg-[#A52D50] group-hover:text-white">
                    <ArrowUpRight size={13} />
                  </div>
                </div>

                <p className="mt-2 min-h-[55px] text-[10px] leading-[1.8] text-[#351525]/60 sm:text-[11px]">
                  {project.description}
                </p>

                {/* TECHNOLOGY TAGS */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#351525]/[0.09] bg-[#F5F5F5] px-2 py-1 text-[7px] font-medium text-[#351525]/65 transition-colors duration-300 group-hover:border-[#A52D50]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* LINKS */}
                <div className="mt-3 flex items-center justify-between border-t border-[#351525]/[0.08] pt-3">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-[9px] font-semibold text-[#351525] transition-colors hover:text-[#A52D50]"
                  >
                    Live Preview

                    <ExternalLink
                      size={11}
                      className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code`}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#351525]/10 text-[#351525]/65 transition-all duration-300 hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
                  >
                    <GithubIcon size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-[16px] border border-[#A52D50]/15 bg-white/65 px-5 py-5 sm:flex-row sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/[0.08] text-[#A52D50]">
              <Layers3 size={17} />
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[#351525]">
                Want to explore more?
              </h3>

              <p className="mt-1 text-[9px] text-[#351525]/50">
                Discover more projects and experiments.
              </p>
            </div>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[#A52D50] px-4 py-2.5 text-[9px] font-semibold tracking-wide text-white shadow-[0_8px_25px_rgba(165,45,80,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#8E2343] hover:shadow-[0_12px_30px_rgba(165,45,80,0.25)]"
          >
            Explore All Projects

            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* SECTION STYLES */}
      <style jsx global>{`
        .projects-grid {
          background-image:
            linear-gradient(rgba(53, 21, 37, 0.07) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(53, 21, 37, 0.07) 1px,
              transparent 1px
            );
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card,
          .project-card *,
          .project-image img {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
