
"use client";

import {
  ArrowUpRight,
  Code2,
  Palette,
  Server,
  Database,
  Sparkles,
  Layers3,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "01 / FRONTEND",
    title: "Web Development",
    description:
      "Engineering modern digital experiences with responsive interfaces, clean architecture and performance-focused frontend solutions.",
    icon: Code2,
    theme: "dark",
    capabilities: [
      "Responsive & pixel-perfect interfaces",
      "Modern component architecture",
      "Performance optimization",
      "Cross-device compatibility",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    category: "02 / BACKEND",
    title: "Backend Engineering",
    description:
      "Building reliable server-side systems, scalable APIs and secure application architecture to power modern web products.",
    icon: Server,
    theme: "light",
    capabilities: [
      "REST API development",
      "Authentication systems",
      "Server-side application logic",
      "Secure backend architecture",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
    ],
  },
  {
    number: "03",
    category: "03 / DATA & TOOLS",
    title: "Database & Infrastructure",
    description:
      "Structuring application data and managing development workflows with reliable tools and efficient database solutions.",
    icon: Database,
    theme: "light",
    capabilities: [
      "Database architecture",
      "Data modeling & integration",
      "Version control workflows",
      "API testing & debugging",
    ],
    technologies: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Firebase",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
  {
    number: "04",
    category: "04 / DESIGN & COMMERCE",
    title: "Digital Design & Commerce",
    description:
      "Creating visually consistent digital products, user-focused experiences and flexible online business platforms.",
    icon: Palette,
    theme: "dark",
    capabilities: [
      "UI/UX design principles",
      "Website customization",
      "E-commerce solutions",
      "Brand-focused visual design",
    ],
    technologies: [
      "Figma",
      "Sass",
      "WordPress",
      "Shopify",
      "Bootstrap",
    ],
  },
];

function ServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  const Icon = service.icon;
  const isDark = service.theme === "dark";

  return (
    <article
      className={`
        group relative flex h-full flex-col overflow-hidden
        border p-6 transition-all duration-500
        hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(53,21,37,0.12)]
        sm:p-7
        ${
          isDark
            ? "border-[#292126] bg-[#171317] text-white"
            : "border-[#E7DFE2] bg-[#F7F5F5] text-[#351525]"
        }
      `}
    >
      {/* Top metadata */}
      <div className="mb-6 flex items-center justify-between">
        <div
          className={`
            flex h-10 w-10 items-center justify-center
            border transition-all duration-300
            ${
              isDark
                ? "border-white/10 bg-white/[0.06] text-[#D49AAA] group-hover:border-[#D49AAA]/50"
                : "border-[#A52D50]/15 bg-[#A52D50]/[0.06] text-[#A52D50] group-hover:bg-[#A52D50] group-hover:text-white"
            }
          `}
        >
          <Icon size={19} strokeWidth={1.6} />
        </div>

        <span
          className={`text-[10px] font-semibold tracking-[0.2em] ${
            isDark ? "text-white/35" : "text-[#A99BA1]"
          }`}
        >
          {service.category}
        </span>
      </div>

      {/* Service title */}
      <h3
        className={`max-w-[280px] text-[22px] font-bold leading-tight tracking-[-0.04em] sm:text-[25px] ${
          isDark ? "text-white" : "text-[#351525]"
        }`}
      >
        {service.title}
      </h3>

      <p
        className={`mt-3 text-[12px] leading-[1.8] ${
          isDark ? "text-white/55" : "text-[#796D73]"
        }`}
      >
        {service.description}
      </p>

      {/* Capabilities */}
      <div className="mt-5">
        <p
          className={`mb-3 text-[9px] font-bold uppercase tracking-[0.2em] ${
            isDark ? "text-[#D49AAA]" : "text-[#A52D50]"
          }`}
        >
          What I Deliver
        </p>

        <ul className="space-y-2.5">
          {service.capabilities.map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2.5 text-[11px] leading-relaxed ${
                isDark ? "text-white/80" : "text-[#574951]"
              }`}
            >
              <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#A52D50]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Technology divider */}
      <div
        className={`my-5 h-px ${
          isDark ? "bg-white/10" : "bg-[#E5DDE0]"
        }`}
      />

      {/* Technologies */}
      <div className="mt-auto">
        <div className="mb-3 flex items-center justify-between">
          <p
            className={`text-[9px] font-bold uppercase tracking-[0.2em] ${
              isDark ? "text-[#D49AAA]" : "text-[#A52D50]"
            }`}
          >
            Technologies
          </p>

          <span
            className={`text-[10px] ${
              isDark ? "text-white/35" : "text-[#A99BA1]"
            }`}
          >
            {String(service.technologies.length).padStart(2, "0")} TOOLS
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {service.technologies.map((technology) => (
            <span
              key={technology}
              className={`
                border px-2.5 py-1.5 text-[9px] font-medium
                transition-all duration-300
                ${
                  isDark
                    ? "border-white/10 bg-white/[0.035] text-white/65 group-hover:border-[#D49AAA]/30"
                    : "border-[#E5DDE0] bg-white text-[#695A61] group-hover:border-[#A52D50]/40"
                }
              `}
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className={`absolute bottom-0 left-0 h-[3px] w-0 bg-[#A52D50] transition-all duration-500 group-hover:w-full`}
      />
    </article>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F5F5] px-4 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1300px]">

        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 border border-[#A52D50]/15 bg-white px-4 py-2">
              <Sparkles size={13} className="text-[#A52D50]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A52D50]">
                Expertise & Capabilities
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.045em] text-[#351525] sm:text-5xl">
              What I{" "}
              <span className="text-[#A52D50]">Do Best.</span>
            </h2>
          </div>

          <p className="max-w-[390px] text-sm leading-7 text-[#796D73]">
            A combination of engineering, design and technology
            to create thoughtful digital products from concept
            to execution.
          </p>
        </div>

        {/* Main design frame */}
        <div className="rounded-[30px] bg-[#A52D50] p-[9px] shadow-[0_25px_80px_rgba(53,21,37,0.12)] sm:rounded-[36px] sm:p-3">

          <div className="relative overflow-hidden rounded-[23px] bg-white p-5 sm:rounded-[29px] sm:p-7 lg:min-h-[790px] lg:p-8">

            {/* Background texture */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:radial-gradient(#351525_0.7px,transparent_0.7px)] [background-size:15px_15px]" />

            {/* Center editorial content */}
            <div className="relative z-10 mb-10 py-5 text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:w-[38%] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:py-0">

              <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#A52D50]/20 text-[#A52D50]">
                <Layers3 size={19} strokeWidth={1.5} />
              </div>

              <span className="mb-4 block text-[9px] font-bold uppercase tracking-[0.3em] text-[#A52D50] sm:text-[10px]">
                Beyond Ordinary Development
              </span>

              <h3 className="text-[34px] font-black leading-[1.06] tracking-[-0.065em] text-[#20151B] sm:text-[42px] md:text-[48px] lg:text-[clamp(2rem,3.6vw,3.5rem)]">
                BUILDING
                <br />
                DIGITAL
                <br />
                <span className="text-[#A52D50]">
                  EXPERIENCES
                </span>
                <br />
                THAT MATTER.
              </h3>

              <p className="mx-auto mt-5 max-w-[290px] text-[11px] leading-6 text-[#81747A] sm:text-xs">
                Thoughtful design. Clean engineering.
                Modern technology. Meaningful results.
              </p>

              <a
                href="/contact"
                className="group mt-7 inline-flex items-center gap-3 border-b border-[#A52D50] pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A52D50] transition-all hover:gap-5"
              >
                Let's Build Something
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <div className="mt-8 hidden items-center justify-center gap-3 lg:flex">
                <span className="h-px w-8 bg-[#D9C7CE]" />
                <span className="text-[9px] font-semibold tracking-[0.2em] text-[#B7A8AE]">
                  DESIGN / DEVELOP / DEPLOY
                </span>
                <span className="h-px w-8 bg-[#D9C7CE]" />
              </div>
            </div>

            {/* Four corner service cards */}
            <div className="relative z-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:absolute lg:inset-0 lg:grid-cols-1 lg:gap-0">

              <div className="lg:absolute lg:left-[2.5%] lg:top-[3.5%] lg:h-[42%] lg:w-[29%] lg:max-w-[355px]">
                <ServiceCard service={services[0]} />
              </div>

              <div className="lg:absolute lg:right-[2.5%] lg:top-[3.5%] lg:h-[42%] lg:w-[29%] lg:max-w-[355px]">
                <ServiceCard service={services[1]} />
              </div>

              <div className="lg:absolute lg:bottom-[3.5%] lg:left-[2.5%] lg:h-[42%] lg:w-[29%] lg:max-w-[355px]">
                <ServiceCard service={services[2]} />
              </div>

              <div className="lg:absolute lg:bottom-[3.5%] lg:right-[2.5%] lg:h-[42%] lg:w-[29%] lg:max-w-[355px]">
                <ServiceCard service={services[3]} />
              </div>

            </div>

          </div>
        </div>

        {/* Footer information */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#8B7B82]">
            <span className="font-bold text-[#351525]">
              04
            </span>{" "}
            Specializations
            <span className="mx-2 text-[#D2C4C9]">/</span>
            Full-stack Development
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A52D50]">
            ENGINEERED WITH PURPOSE.
          </p>
        </div>

      </div>
    </section>
  );
}

// Named export
export { ServicesSection };

// Default export
export default ServicesSection;
