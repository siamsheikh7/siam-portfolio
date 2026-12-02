
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

type Theme = "burgundy" | "blue";

const themes = {
  burgundy: {
    image: "/images/portrait-burgundy.png",
    label: "BURGUNDY EDITION",
    number: "01",
    background: "#10080D",
    accent: "#E5A18B",
    secondary: "#A52D50",
    glow: "rgba(173, 40, 72, 0.30)",
    ring: "rgba(235, 153, 133, 0.72)",
    smoke: "rgba(153, 35, 65, 0.26)",
    description: "Warm tones. Bold ideas. Timeless creativity.",
  },
  blue: {
    image: "/images/portrait-blue.png",
    label: "BLUE EDITION",
    number: "02",
    background: "#050B17",
    accent: "#38AFFF",
    secondary: "#0878FF",
    glow: "rgba(0, 112, 255, 0.34)",
    ring: "rgba(50, 166, 255, 0.88)",
    smoke: "rgba(0, 100, 255, 0.25)",
    description: "Cool tones. Clear vision. Limitless creativity.",
  },
};

const particles = [
  { left: "8%", top: "22%", delay: "0s", size: "3px" },
  { left: "25%", top: "12%", delay: "1.2s", size: "4px" },
  { left: "75%", top: "13%", delay: "0.5s", size: "3px" },
  { left: "90%", top: "35%", delay: "2s", size: "4px" },
  { left: "12%", top: "70%", delay: "1.6s", size: "3px" },
  { left: "83%", top: "76%", delay: "0.8s", size: "3px" },
  { left: "56%", top: "8%", delay: "2.4s", size: "2px" },
  { left: "96%", top: "58%", delay: "1.1s", size: "3px" },
];

export function HeroSection() {
  const [activeTheme, setActiveTheme] = useState<Theme>("burgundy");

  const current = themes[activeTheme];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTheme((previous) =>
        previous === "burgundy" ? "blue" : "burgundy"
      );
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-80px)] overflow-hidden text-white"
      style={{
        backgroundColor: current.background,
        transition: "background-color 1200ms ease",
      }}
    >
      {/* CINEMATIC ANIMATION STYLES */}
      <style jsx global>{`
        @keyframes smokeFlowOne {
          0%, 100% {
            translate: -5% 2%;
            scale: 1 1;
            opacity: 0.55;
          }
          50% {
            translate: 7% -5%;
            scale: 1.2 0.85;
            opacity: 0.95;
          }
        }

        @keyframes smokeFlowTwo {
          0%, 100% {
            translate: 5% 0%;
            scale: 1.1 1;
            opacity: 0.4;
          }
          50% {
            translate: -8% -7%;
            scale: 0.85 1.2;
            opacity: 0.85;
          }
        }

        @keyframes smokeFlowThree {
          0%, 100% {
            translate: 0% 5%;
            scale: 1;
            opacity: 0.3;
          }
          50% {
            translate: 8% -6%;
            scale: 1.25;
            opacity: 0.7;
          }
        }

        @keyframes orbitSpin {
          from {
            rotate: 0deg;
          }
          to {
            rotate: 360deg;
          }
        }

        @keyframes orbitSpinReverse {
          from {
            rotate: 360deg;
          }
          to {
            rotate: 0deg;
          }
        }

        @keyframes techFloat {
          0%, 100% {
            translate: 0 0;
            opacity: 0.65;
          }
          50% {
            translate: 0 -12px;
            opacity: 1;
          }
        }

        @keyframes orbitPulse {
          0%, 100% {
            scale: 1;
            opacity: 0.7;
          }
          50% {
            scale: 1.4;
            opacity: 1;
          }
        }

        .hero-smoke {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(42px);
          mix-blend-mode: screen;
          will-change: translate, scale, opacity;
        }

        .hero-smoke-one {
          left: -12%;
          top: 35%;
          width: 125%;
          height: 48%;
          animation: smokeFlowOne 9s ease-in-out infinite;
        }

        .hero-smoke-two {
          left: 12%;
          top: 48%;
          width: 105%;
          height: 40%;
          filter: blur(55px);
          animation: smokeFlowTwo 12s ease-in-out infinite;
        }

        .hero-smoke-three {
          left: 5%;
          top: 20%;
          width: 110%;
          height: 35%;
          filter: blur(60px);
          animation: smokeFlowThree 11s ease-in-out infinite;
        }

        .hero-orbit-spin {
          animation: orbitSpin 22s linear infinite;
          transform-origin: center;
          will-change: rotate;
        }

        .hero-orbit-reverse {
          animation: orbitSpinReverse 30s linear infinite;
          transform-origin: center;
          will-change: rotate;
        }

        .hero-tech-float {
          animation: techFloat 4s ease-in-out infinite;
        }

        .hero-orbit-pulse {
          animation: orbitPulse 2.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-smoke,
          .hero-orbit-spin,
          .hero-orbit-reverse,
          .hero-tech-float,
          .hero-orbit-pulse {
            animation: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `
              radial-gradient(ellipse at 72% 52%, ${current.glow}, transparent 48%),
              radial-gradient(ellipse at 0% 100%, ${current.smoke}, transparent 48%),
              linear-gradient(110deg, #08080D 0%, ${current.background} 65%, #03060D 100%)
            `,
          }}
        />

        <div
          className="absolute -right-32 top-[10%] h-[520px] w-[520px] rounded-full blur-[150px] transition-all duration-1000"
          style={{ backgroundColor: current.glow }}
        />

        <div
          className="absolute -bottom-40 left-[35%] h-[400px] w-[500px] rounded-full blur-[150px] transition-all duration-1000"
          style={{ backgroundColor: current.smoke }}
        />

        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:65px_65px]" />

        {/* Particles */}
        {particles.map((particle, index) => (
          <span
            key={index}
            className="absolute animate-pulse rounded-full transition-colors duration-1000"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              backgroundColor: current.accent,
              boxShadow: `0 0 14px ${current.accent}`,
              animationDelay: particle.delay,
              opacity: 0.75,
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="relative mx-auto grid min-h-[calc(100svh-80px)] max-w-[1600px] items-center gap-2 px-6 py-10 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:px-16 xl:px-20">

        {/* LEFT CONTENT */}
        <div className="relative z-20 order-2 pb-8 pt-5 lg:order-1 lg:py-16">

          {/* Availability */}
          <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs tracking-wide text-white/85">
              Available for opportunities
            </span>
          </div>

          {/* Intro */}
          <div className="mb-7 flex items-center gap-4">
            <span
              className="h-[2px] w-12 transition-colors duration-1000"
              style={{ backgroundColor: current.accent }}
            />
            <p
              className="text-sm font-semibold tracking-wide transition-colors duration-1000"
              style={{ color: current.accent }}
            >
              Hello, I'm Siam Sheikh
            </p>
          </div>

          {/* Heading */}
          <h1 className="max-w-[720px] text-[clamp(3.5rem,6.7vw,6.8rem)] font-bold leading-[0.91] tracking-[-0.065em]">
            <span className="block">Building</span>
            <span className="block text-white/65">Digital</span>
            <span className="block">
              Experiences
              <span
                className="transition-colors duration-1000"
                style={{ color: current.accent }}
              >
                .
              </span>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-[510px] text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            I'm a software engineer and creative web developer
            focused on building exceptional digital products
            through thoughtful design and modern technology.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-4 rounded-full bg-[#F5F5F5] px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(255,255,255,0.18)]"
            >
              Explore My Work
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/40 bg-white/[0.03] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              Let's Talk
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/siamsheikh7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white transition-colors hover:text-blue-400"
            >
              <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 0 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white transition-colors hover:text-blue-400"
            >
              <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.09 18.91H5.12V9.37h2.97v9.54ZM6.6 8.07a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.31 10.84h-2.97v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.63V9.37h2.85v1.3h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.56v5.23Z" />
              </svg>
            </a>

            <span className="h-8 w-px bg-white/25" />

            <a
              href="#about"
              className="flex items-center gap-3 text-[10px] font-medium tracking-[0.25em] text-white/70 transition hover:text-white"
            >
              SCROLL TO EXPLORE
              <ArrowDown size={17} />
            </a>
          </div>
        </div>

        {/* RIGHT PORTRAIT */}
        <div className="relative order-1 mx-auto h-[470px] w-full max-w-[690px] sm:h-[590px] lg:order-2 lg:h-[min(760px,calc(100svh-100px))]">

          {/* MAIN ATMOSPHERE */}
          <div
            className="absolute left-1/2 top-[48%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] transition-all duration-1000"
            style={{ backgroundColor: current.glow }}
          />

          {/* CINEMATIC SMOKE LAYERS */}
          <div className="pointer-events-none absolute inset-0 z-[5] overflow-visible">

            {/* Smoke layer 1 */}
            <div
              className="hero-smoke hero-smoke-one"
              style={{
                background: `
                  radial-gradient(ellipse at 30% 50%, ${current.smoke} 0%, transparent 65%),
                  radial-gradient(ellipse at 70% 45%, ${current.glow} 0%, transparent 65%)
                `,
              }}
            />

            {/* Smoke layer 2 */}
            <div
              className="hero-smoke hero-smoke-two"
              style={{
                background: `
                  radial-gradient(ellipse at 60% 40%, ${current.glow} 0%, transparent 60%),
                  radial-gradient(ellipse at 30% 65%, ${current.smoke} 0%, transparent 70%)
                `,
              }}
            />

            {/* Smoke layer 3 */}
            <div
              className="hero-smoke hero-smoke-three"
              style={{
                background: `
                  radial-gradient(ellipse at 50% 50%, ${current.smoke} 0%, transparent 65%)
                `,
              }}
            />
          </div>

          {/* OUTER CIRCULAR RING */}
          <div
            className="absolute left-1/2 top-[45%] z-[6] h-[78%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-1000"
            style={{
              borderColor: current.ring,
              opacity: 0.55,
              boxShadow: `
                0 0 18px ${current.glow},
                0 0 45px ${current.glow},
                inset 0 0 35px ${current.glow}
              `,
            }}
          />

          {/* INNER CIRCULAR RING */}
          <div
            className="absolute left-1/2 top-[45%] z-[6] h-[65%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-1000"
            style={{
              borderColor: current.ring,
              opacity: 0.25,
            }}
          />

          {/* FIRST ROTATING DEVELOPER ORBIT */}
          <div className="absolute left-1/2 top-[47%] z-[8] h-[34%] w-[116%] -translate-x-1/2 -translate-y-1/2 rotate-[-20deg]">
            <div
              className="hero-orbit-spin absolute inset-0 rounded-[50%] border"
              style={{
                borderColor: current.accent,
                boxShadow: `0 0 18px ${current.glow}, inset 0 0 15px ${current.glow}`,
                opacity: 0.85,
              }}
            >
              {/* Orbit light */}
              <span
                className="hero-orbit-pulse absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
                style={{
                  backgroundColor: current.accent,
                  boxShadow: `0 0 12px 4px ${current.accent}, 0 0 35px ${current.accent}`,
                }}
              />

              <span
                className="absolute left-[15%] top-[10%] h-2 w-2 rounded-full"
                style={{
                  backgroundColor: current.accent,
                  boxShadow: `0 0 12px 4px ${current.accent}`,
                }}
              />
            </div>
          </div>

          {/* SECOND DIAGONAL ORBIT */}
          <div className="absolute left-1/2 top-[45%] z-[7] h-[30%] w-[112%] -translate-x-1/2 -translate-y-1/2 rotate-[55deg]">
            <div
              className="hero-orbit-reverse absolute inset-0 rounded-[50%] border"
              style={{
                borderColor: current.ring,
                opacity: 0.48,
                boxShadow: `0 0 15px ${current.glow}`,
              }}
            >
              <span
                className="absolute right-[12%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full"
                style={{
                  backgroundColor: current.accent,
                  boxShadow: `0 0 12px 4px ${current.accent}`,
                }}
              />
            </div>
          </div>

          {/* DEVELOPER ELEMENT - CODE SYMBOL */}
          <div className="hero-tech-float absolute left-[7%] top-[25%] z-[12] hidden sm:block">
            <div
              className="rounded-xl border px-3 py-2 backdrop-blur-xl"
              style={{
                borderColor: `${current.accent}55`,
                backgroundColor: `${current.background}AA`,
                boxShadow: `0 0 25px ${current.glow}`,
              }}
            >
              <span
                className="font-mono text-sm font-semibold tracking-wider"
                style={{ color: current.accent }}
              >
                {"</>"}
              </span>
            </div>
          </div>

          {/* DEVELOPER ELEMENT - BRACES */}
          <div className="hero-tech-float absolute right-[8%] top-[32%] z-[12] hidden sm:block [animation-delay:1s]">
            <div
              className="rounded-xl border px-3 py-2 backdrop-blur-xl"
              style={{
                borderColor: `${current.accent}55`,
                backgroundColor: `${current.background}AA`,
                boxShadow: `0 0 25px ${current.glow}`,
              }}
            >
              <span
                className="font-mono text-sm font-semibold"
                style={{ color: current.accent }}
              >
                {"{ }"}
              </span>
            </div>
          </div>

          {/* SMALL DEVELOPMENT LABEL */}
          <div className="absolute left-[3%] top-[62%] z-[12] hidden items-center gap-2 sm:flex">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: current.accent,
                boxShadow: `0 0 10px ${current.accent}`,
              }}
            />
            <span
              className="font-mono text-[9px] tracking-[0.18em]"
              style={{ color: current.accent, opacity: 0.8 }}
            >
              CREATIVE.DEV
            </span>
          </div>

          {/* PORTRAIT IMAGES */}
          <div className="absolute inset-0 z-10">

            {/* Burgundy portrait - unchanged */}
            <div
              className={`absolute inset-0 transition-all duration-[1300ms] ease-in-out ${
                activeTheme === "burgundy"
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-3 scale-[0.97] opacity-0"
              }`}
            >
              <Image
                src={themes.burgundy.image}
                alt="Siam Sheikh wearing a burgundy T-shirt"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-contain object-bottom"
              />
            </div>

            {/* Blue portrait - unchanged */}
            <div
              className={`absolute inset-0 transition-all duration-[1300ms] ease-in-out ${
                activeTheme === "blue"
                  ? "-translate-y-5 scale-[1.09] opacity-100"
                  : "translate-y-3 scale-[1.03] opacity-0"
              }`}
            >
              <Image
                src={themes.blue.image}
                alt="Siam Sheikh wearing a blue outfit and scarf"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* BOTTOM PORTRAIT FADE */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 z-10 h-[18%] w-full transition-all duration-1000"
            style={{
              background: `linear-gradient(to top, ${current.background} 0%, transparent 100%)`,
            }}
          />

          {/* PORTRAIT INFORMATION */}
          <div className="absolute bottom-4 right-1 z-20 flex items-end gap-4 sm:bottom-8 sm:right-2">
            <div className="text-right">
              <p className="mb-2 text-[9px] tracking-[0.28em] text-white/65 sm:text-[10px]">
                PORTRAIT COLLECTION
              </p>

              <p className="text-sm font-bold tracking-[0.16em] text-white sm:text-base">
                {current.label}
              </p>

              <p className="mt-1 max-w-[190px] text-[10px] text-white/65 sm:text-xs">
                {current.description}
              </p>
            </div>

            <span
              className="text-5xl font-light tracking-tighter transition-colors duration-1000 sm:text-6xl"
              style={{ color: current.accent }}
            >
              {current.number}
            </span>
          </div>

          {/* THEME SWITCHER */}
          <div className="absolute right-2 top-4 z-30 flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-2.5 backdrop-blur-xl sm:right-5 sm:top-7">
            <button
              type="button"
              onClick={() => setActiveTheme("burgundy")}
              aria-label="Burgundy theme"
              aria-pressed={activeTheme === "burgundy"}
              className={`h-5 w-5 rounded-full border-2 transition-all duration-300 ${
                activeTheme === "burgundy"
                  ? "scale-125 border-white shadow-[0_0_15px_rgba(225,75,110,0.8)]"
                  : "border-white/30 opacity-60 hover:opacity-100"
              }`}
              style={{ backgroundColor: "#A52D50" }}
            />

            <button
              type="button"
              onClick={() => setActiveTheme("blue")}
              aria-label="Blue theme"
              aria-pressed={activeTheme === "blue"}
              className={`h-5 w-5 rounded-full border-2 transition-all duration-300 ${
                activeTheme === "blue"
                  ? "scale-125 border-white shadow-[0_0_15px_rgba(40,160,255,0.8)]"
                  : "border-white/30 opacity-60 hover:opacity-100"
              }`}
              style={{ backgroundColor: "#0878FF" }}
            />
          </div>

          {/* COLOR ADAPTIVE LABEL */}
          <div className="absolute bottom-[27%] right-1 z-20 hidden items-center gap-2 sm:flex">
            <Sparkles size={13} style={{ color: current.accent }} />
            <span className="text-[9px] tracking-[0.22em] text-white/55">
              COLOR ADAPTIVE
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM CINEMATIC LIGHT */}
      <div
        className="absolute bottom-0 left-0 z-30 h-[2px] w-full transition-all duration-1000"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${current.secondary} 35%, ${current.accent} 50%, ${current.secondary} 70%, transparent 100%)`,
          boxShadow: `0 0 18px ${current.accent}`,
        }}
      />
    </section>
  );
}
