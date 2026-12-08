"use client";

import Link from "next/link";
import { ArrowRight, Code2, Server, Database, Palette, Rocket, Sparkles, CheckCircle2 } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building modern, responsive, and interactive user interfaces with React, Next.js, and Tailwind CSS.",
    icon: Code2,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    deliverables: ["Responsive web apps", "Component libraries", "Performance optimization", "Accessibility"],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Robust APIs and scalable server-side solutions with Node.js, Express, and MongoDB.",
    icon: Server,
    technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    deliverables: ["REST APIs", "Authentication systems", "Database design", "Real-time features"],
  },
  {
    number: "03",
    title: "Full-Stack Development",
    description: "End-to-end web application development from concept to deployment.",
    icon: Rocket,
    technologies: ["Next.js", "Node.js", "MongoDB", "TypeScript"],
    deliverables: ["Complete web apps", "Admin dashboards", "API integration", "Deployment"],
  },
  {
    number: "04",
    title: "UI/UX Implementation",
    description: "Translating designs into pixel-perfect, accessible, and performant interfaces.",
    icon: Palette,
    technologies: ["Figma", "Tailwind CSS", "CSS", "Framer Motion"],
    deliverables: ["Design systems", "Responsive layouts", "Animations", "Brand consistency"],
  },
  {
    number: "05",
    title: "Database Solutions",
    description: "Efficient data management with reliable and structured database systems.",
    icon: Database,
    technologies: ["MongoDB", "PostgreSQL", "Redis", "Mongoose"],
    deliverables: ["Schema design", "Query optimization", "Data migration", "Backup strategies"],
  },
  {
    number: "06",
    title: "E-Commerce Development",
    description: "Building online stores with modern shopping experiences.",
    icon: Rocket,
    technologies: ["Shopify", "WordPress", "Next.js", "Stripe"],
    deliverables: ["Store setup", "Payment integration", "Inventory management", "Analytics"],
  },
];

export default function ServicesPageClient() {
  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#351525]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4B071F] to-[#A52D50] py-20 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#D77A96]" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#D77A96]">Services</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            What I Can Build
            <span className="block text-[#D77A96]">For You</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            From concept to deployment, I deliver scalable, secure, and user-focused digital solutions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group rounded-2xl border border-[#351525]/[0.09] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/[0.08] text-[#A52D50]">
                    <Icon size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#A52D50]">{service.number}</span>
                    <h3 className="text-lg font-bold text-[#351525]">{service.title}</h3>
                  </div>
                </div>
                <p className="text-sm leading-7 text-[#351525]/70 mb-4">{service.description}</p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[9px] font-medium text-[#351525]/65 border border-[#351525]/[0.09]">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="border-t border-[#351525]/[0.08] pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A52D50] mb-2">Deliverables</p>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-[#351525]/70">
                        <CheckCircle2 size={12} className="text-[#A52D50]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#4B071F] to-[#A52D50] p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Have a project in mind?</h2>
          <p className="text-sm text-white/70 mb-6 max-w-lg mx-auto">
            Let&apos;s discuss how I can help bring your ideas to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#4B071F] transition-all hover:-translate-y-0.5"
          >
            Get In Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
