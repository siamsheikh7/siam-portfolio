
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Server,
  Database,
  Palette,
  Rocket,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "FRONTEND",
    title: "Web Development",
    description:
      "Building modern, responsive and interactive digital experiences.",
    icon: Code2,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind"],
    dark: true,
  },
  {
    number: "02",
    category: "BACKEND",
    title: "Backend Development",
    description:
      "Robust APIs and scalable server-side solutions for modern applications.",
    icon: Server,
    technologies: ["Node.js", "Express", "MongoDB"],
    dark: false,
  },
  {
    number: "03",
    category: "DATA & INFRA",
    title: "Database Solutions",
    description:
      "Efficient data management with reliable and structured database systems.",
    icon: Database,
    technologies: ["MongoDB", "Firebase"],
    dark: false,
  },
  {
    number: "04",
    category: "DESIGN & COMMERCE",
    title: "UI/UX & E-Commerce",
    description:
      "Engaging designs and powerful online business platforms.",
    icon: Palette,
    technologies: ["Figma", "WordPress", "Shopify", "Bootstrap"],
    dark: true,
  },
];

const techGroups = [
  {
    title: "Frontend",
    items: [
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    title: "Backend & Database",
    items: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
  {
    title: "Design & CMS",
    items: [
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "WordPress",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
      },
      {
        name: "Shopify",
        icon: "https://cdn.simpleicons.org/shopify/7AB55C",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
    ],
  },
];

function ServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  const Icon = service.icon;

  return (
    <article
      className={`group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-[24px] border p-6 transition-all duration-500 hover:-translate-y-1 sm:p-7 lg:min-h-[220px] ${
        service.dark
          ? "border-[#681D39] bg-gradient-to-br from-[#4B102A] via-[#5A1734] to-[#351020] text-[#FDF8F9] shadow-[0_12px_35px_rgba(74,16,42,0.10)]"
          : "border-[#E7CDD5] bg-white/65 text-[#351525] shadow-[0_10px_30px_rgba(53,21,37,0.035)] hover:border-[#C9879D] hover:bg-white"
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          service.dark
            ? "bg-[#A52D50]/20 opacity-60"
            : "bg-[#D49AAA]/20 opacity-0"
        }`}
      />

      <div className="relative z-10 flex items-start gap-4 sm:gap-5">
        <div
          className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[18px] sm:h-[76px] sm:w-[76px] ${
            service.dark
              ? "bg-[#E7A6B9] text-[#57142F]"
              : "bg-[#F2DCE3] text-[#7A2342]"
          }`}
        >
          <Icon size={34} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1 pt-1">
          <p
            className={`mb-2 text-[10px] font-bold tracking-[0.18em] sm:text-[11px] ${
              service.dark ? "text-[#E7A6B9]" : "text-[#A52D50]"
            }`}
          >
            {service.number} / {service.category}
          </p>

          <h3 className="text-[18px] font-bold tracking-[-0.04em] sm:text-[21px]">
            {service.title}
          </h3>

          <p
            className={`mt-2 max-w-[330px] text-[12px] leading-[1.75] sm:text-[13px] ${
              service.dark ? "text-[#F0DCE3]" : "text-[#74636B]"
            }`}
          >
            {service.description}
          </p>
        </div>

        <div
          className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 sm:flex ${
            service.dark
              ? "bg-[#A52D50] text-white"
              : "bg-[#57142F] text-white"
          }`}
        >
          <ArrowUpRight size={19} />
        </div>
      </div>

      <div
        className={`relative z-10 mt-6 flex flex-wrap gap-2 border-t pt-4 ${
          service.dark ? "border-white/15" : "border-[#EAD9DF]"
        }`}
      >
        {service.technologies.map((tech) => (
          <span
            key={tech}
            className={`rounded-full border px-3 py-1.5 text-[10px] font-medium transition-colors sm:text-[11px] ${
              service.dark
                ? "border-white/25 text-[#F8E9EE] group-hover:border-[#E7A6B9]"
                : "border-[#DAB6C2] text-[#593044] group-hover:bg-[#F8EDF1]"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[#F5F5F5] px-5 py-20 text-[#351525] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 -top-28 -z-10 h-64 w-64 rounded-full bg-[#A52D50]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-[38%] -z-10 h-80 w-80 rounded-full bg-[#D49AAA]/75 blur-3xl" />

      <div className="mx-auto max-w-[1380px]">
        {/* Section heading */}
        <div className="mb-12 grid items-end gap-9 lg:mb-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9AAB9] px-4 py-2 text-[11px] font-bold tracking-[0.12em] text-[#751F40]">
              <Sparkles size={14} />
              MY EXPERTISE
            </div>

            <h2 className="max-w-[650px] font-serif text-[clamp(34px,5vw,56px)] font-bold leading-[0.98] tracking-[-0.055em] text-[#171116]">
              What I Can Build
              <br />
              <span className="text-[#8B2448]">For You.</span>
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-[1fr_auto_auto] sm:items-center lg:gap-6">
            <p className="max-w-[350px] border-l border-[#D9AAB9] pl-5 text-[14px] leading-7 text-[#65545D] sm:text-[15px]">
              I deliver scalable, secure and user-focused solutions.
            </p>

            <div className="border-l border-[#E1C6CF] pl-5 sm:pl-6">
              <Code2 size={23} className="mb-2 text-[#8B2448]" />
              <p className="font-serif text-[38px] font-bold leading-none text-[#651A38]">
                5+
              </p>
              <p className="mt-2 whitespace-nowrap text-[11px] text-[#66545D]">
                Years Experience
              </p>
            </div>

            <div className="border-l border-[#E1C6CF] pl-5 sm:pl-6">
              <Sparkles size={23} className="mb-2 text-[#8B2448]" />
              <p className="font-serif text-[38px] font-bold leading-none text-[#651A38]">
                Multiple
              </p>
              <p className="mt-2 whitespace-nowrap text-[11px] text-[#66545D]">
                Projects Built
              </p>
            </div>
          </div>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>

        {/* Technology stack */}
        <div className="mt-20 grid gap-9 lg:mt-24 lg:grid-cols-[0.85fr_2fr] lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-5 w-[3px] rounded-full bg-[#8B2448]" />
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#751F40]">
                TECHNOLOGIES I WORK WITH
              </p>
            </div>

            <h3 className="font-serif text-[40px] font-bold leading-[1.05] tracking-[-0.04em] text-[#171116] sm:text-[48px]">
              My <span className="text-[#8B2448]">Tech Stack</span>
            </h3>

            <p className="mt-4 max-w-[300px] text-[14px] leading-7 text-[#74636B]">
              Modern tools and technologies for building better digital
              solutions.
            </p>
          </div>

          <div className="grid gap-7 border-l border-[#DFC3CD] pl-5 sm:pl-7 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr]">
            {techGroups.map((group) => (
              <div key={group.title} className="min-w-0">
                <h4 className="mb-5 text-[14px] font-bold tracking-tight text-[#281721]">
                  {group.title}
                </h4>

                <div className="grid grid-cols-3 gap-x-3 gap-y-5">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="group/tech flex min-w-0 flex-col items-center gap-2"
                      title={tech.name}
                    >
                      <div className="flex h-[54px] w-[54px] items-center justify-center rounded-[15px] border border-[#EAD9DF] bg-white/80 p-3 shadow-[0_5px_15px_rgba(53,21,37,0.035)] transition-all duration-300 group-hover/tech:-translate-y-1 group-hover/tech:border-[#C9879D] group-hover/tech:shadow-md">
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <span className="text-center text-[10px] font-medium text-[#55434D] sm:text-[11px]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-20 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#4B102A] via-[#641936] to-[#3D1025] px-6 py-8 text-white shadow-[0_15px_40px_rgba(74,16,42,0.13)] sm:mt-24 sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.045]" />
          <div className="pointer-events-none absolute -bottom-28 right-[20%] h-52 w-52 rounded-full bg-[#A52D50]/30 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5 sm:gap-7">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#F0B8C9]">
                <Rocket size={30} strokeWidth={1.6} />
              </div>

              <div>
                <h3 className="text-[22px] font-bold tracking-tight sm:text-[30px] lg:text-[34px]">
                  Have an idea?
                  <span className="mt-1 block font-medium text-[#D49AAA] sm:ml-2 sm:mt-0 sm:inline">
                    Let&apos;s turn it into reality.
                  </span>
                </h3>
                <p className="mt-2 text-[12px] text-[#E9CFD8] sm:text-[13px]">
                  Let&apos;s build something meaningful together.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-white/65 px-6 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#59142F]"
            >
              Let&apos;s Work Together
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
