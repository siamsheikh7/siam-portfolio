
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

const technologyPairs = [
  [
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Next.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
  ],
  [
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "Tailwind CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
  ],
  [
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Express.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
  ],
  [
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "PostgreSQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
  ],
  [
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
  ],
];

const stats = [
  {
    value: "5+",
    label: "Years of Experience",
    description: "Building for the web",
  },
  {
    value: "Multiple",
    label: "Projects Completed",
    description: "Ideas turned into products",
  },
  {
    value: "Full-stack",
    label: "Development",
    description: "Frontend to backend",
  },
  {
    value: "Modern",
    label: "Technologies",
    description: "Always learning & evolving",
  },
];

type MarbleParticle = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  delay: number;
  stage: number;
  falling: boolean;
  formed: boolean;
};

function TechnologyParticleAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let startTime = 0;
    let currentStage = -1;
    let particles: MarbleParticle[] = [];
    let disposed = false;

    const STAGE_DURATION = 5200;
    const ICON_HOLD = 1300;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const loadImage = (src: string) =>
      new Promise<HTMLImageElement>((resolve) => {
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.onload = () => resolve(image);
        image.onerror = () => resolve(image);
        image.src = src;
      });

    const imagePromises = technologyPairs.flat().map((tech) =>
      loadImage(tech.icon)
    );

    // Website-এর প্রতিটি stage-এর আলাদা particle target তৈরি।
    const createWebsiteTargets = (stage: number) => {
      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d", {
        willReadFrequently: true,
      });

      if (!offCtx) return [];

      const w = 300;
      const h = 180;

      offscreen.width = w;
      offscreen.height = h;

      offCtx.lineWidth = 2;
      offCtx.strokeStyle = "#D77A96";

      if (stage === 0) {
        // Stage 1: Browser + Header + Hero
        offCtx.strokeRect(4, 4, 292, 172);

        offCtx.fillStyle = "#D77A96";
        offCtx.fillRect(5, 5, 290, 19);

        for (let i = 0; i < 3; i++) {
          offCtx.beginPath();
          offCtx.arc(16 + i * 12, 14, 2.5, 0, Math.PI * 2);
          offCtx.fillStyle = "#ffffff";
          offCtx.fill();
        }

        offCtx.fillStyle = "#F4DCE4";
        offCtx.fillRect(24, 48, 105, 7);
        offCtx.fillRect(24, 64, 145, 4);
        offCtx.fillRect(24, 76, 115, 4);

        offCtx.fillStyle = "#A52D50";
        offCtx.fillRect(24, 94, 58, 16);

        offCtx.strokeStyle = "#D77A96";
        offCtx.strokeRect(203, 42, 68, 68);

        offCtx.fillStyle = "#D77A96";
        offCtx.fillRect(215, 54, 44, 44);
      }

      if (stage === 1) {
        // Stage 2: Content section + cards
        offCtx.fillStyle = "#F4DCE4";
        offCtx.fillRect(24, 124, 105, 4);

        for (let i = 0; i < 3; i++) {
          const x = 24 + i * 88;

          offCtx.strokeStyle = "#D77A96";
          offCtx.strokeRect(x, 136, 72, 22);

          offCtx.fillStyle = "#A52D50";
          offCtx.fillRect(x + 8, 143, 20, 3);

          offCtx.fillStyle = "#F4DCE4";
          offCtx.fillRect(x + 8, 151, 48, 2);
        }
      }

      if (stage === 2) {
        // Stage 3: Footer + finishing details
        offCtx.strokeStyle = "#D77A96";
        offCtx.beginPath();
        offCtx.moveTo(24, 164);
        offCtx.lineTo(276, 164);
        offCtx.stroke();

        offCtx.fillStyle = "#D77A96";
        offCtx.fillRect(24, 170, 45, 3);
        offCtx.fillRect(235, 170, 41, 3);
      }

      const imageData = offCtx.getImageData(0, 0, w, h);
      const targets: { x: number; y: number }[] = [];

      const scale = Math.min(width / 340, 1.25);
      const offsetX = width / 2 - (w * scale) / 2;
      const offsetY = height * 0.48;

      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const pixel = (y * w + x) * 4;

          if (imageData.data[pixel + 3] < 70) continue;
          if (Math.random() > 0.72) continue;

          targets.push({
            x: offsetX + x * scale,
            y: offsetY + y * scale,
          });
        }
      }

      return targets;
    };

    const createIconParticles = (
      images: HTMLImageElement[],
      pairIndex: number
    ) => {
      const pair = technologyPairs[pairIndex];
      const iconSize = Math.min(112, width * 0.23);

      const centers = [
        { x: width * 0.34, y: height * 0.29 },
        { x: width * 0.66, y: height * 0.29 },
      ];

      // পাঁচটি pair তিনটি website section-এ particle তৈরি করবে।
      const targets = createWebsiteTargets(pairIndex % 3);

      pair.forEach((tech, index) => {
        const image = images[pairIndex * 2 + index];

        if (!image?.naturalWidth) return;

        const offscreen = document.createElement("canvas");
        const offCtx = offscreen.getContext("2d", {
          willReadFrequently: true,
        });

        if (!offCtx) return;

        offscreen.width = 100;
        offscreen.height = 100;

        try {
          offCtx.clearRect(0, 0, 100, 100);
          offCtx.drawImage(image, 0, 0, 100, 100);

          const imageData = offCtx.getImageData(0, 0, 100, 100);
          const center = centers[index];

          for (let y = 0; y < 100; y += 2) {
            for (let x = 0; x < 100; x += 2) {
              const pixel = (y * 100 + x) * 4;
              const alpha = imageData.data[pixel + 3] / 255;

              if (alpha < 0.3 || Math.random() > 0.82) continue;

              const px =
                center.x + ((x - 50) / 100) * iconSize;

              const py =
                center.y + ((y - 50) / 100) * iconSize;

              const target =
                targets[Math.floor(Math.random() * targets.length)];

              if (!target) continue;

              particles.push({
                x: px,
                y: py,
                targetX: target.x,
                targetY: target.y,
                vx: 0,
                vy: 0,
                radius: 0.25 + Math.random() * 0.35,
                alpha,
                color: "#D77A96",
                delay: Math.random() * 650,
                stage: pairIndex,
                falling: false,
                formed: false,
              });
            }
          }
        } catch {
          console.warn(
            `Unable to create particles for ${tech.name}. Check image CORS permissions.`
          );
        }
      });
    };

    const drawParticles = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width / 2,
        height * 0.38,
        5,
        width / 2,
        height * 0.38,
        width * 0.55
      );

      glow.addColorStop(0, "rgba(165,45,80,0.13)");
      glow.addColorStop(1, "rgba(165,45,80,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        const particleStageTime =
          elapsed - particle.stage * STAGE_DURATION;

        // Icon কিছু সময় স্থির থাকবে।
        if (
          !particle.falling &&
          !particle.formed &&
          particleStageTime >= ICON_HOLD + particle.delay
        ) {
          particle.falling = true;
        }

        if (particle.falling && !particle.formed) {
          // প্রতিটি marble আলাদাভাবে নিচে পড়বে।
          particle.vy += 0.055;
          particle.vy = Math.min(particle.vy, 3.8);

          particle.x += particle.vx;
          particle.y += particle.vy;

          // Target-এর দিকে আস্তে আস্তে guide হবে।
          particle.x += (particle.targetX - particle.x) * 0.009;

          if (particle.y >= particle.targetY) {
            particle.y = particle.targetY;
            particle.vy = 0;
            particle.vx = 0;
            particle.formed = true;
            particle.falling = false;
          }
        }

        if (particle.formed) {
          const dx = particle.targetX - particle.x;
          const dy = particle.targetY - particle.y;

          particle.x += dx * 0.12;
          particle.y += dy * 0.12;

          // Target-এর একদম কাছে এলে exact position-এ স্থির হবে।
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
            particle.x = particle.targetX;
            particle.y = particle.targetY;
          }
        }

        const gradient = ctx.createRadialGradient(
          particle.x - particle.radius * 0.4,
          particle.y - particle.radius * 0.4,
          0,
          particle.x,
          particle.y,
          particle.radius * 1.5
        );

        gradient.addColorStop(0, "#FFEAF0");
        gradient.addColorStop(0.38, particle.color);
        gradient.addColorStop(1, "#702038");

        ctx.globalAlpha = particle.alpha;
        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    const animate = async () => {
      const images = await Promise.all(imagePromises);

      if (disposed) return;

      startTime = performance.now();

      const render = (now: number) => {
        if (disposed) return;

        // Animation একবারই চলবে, কোনো fixed end time নেই।
        const elapsed = now - startTime;

        // পাঁচটি pair-এর stage 0 থেকে 4।
        const stageIndex = Math.min(
          4,
          Math.floor(elapsed / STAGE_DURATION)
        );

        if (stageIndex !== currentStage) {
          currentStage = stageIndex;

          // প্রতিটি stage-এ নতুন technology pair যোগ হবে।
          createIconParticles(images, stageIndex);

          setActiveStage(stageIndex);
        }

        // সব marble-এর position update হবে।
        drawParticles(elapsed);

        // শেষ stage-এর সব marble নিজ নিজ জায়গায় পৌঁছেছে কিনা।
        const allParticlesSettled =
          particles.length > 0 &&
          particles.every((particle) => {
            const dx = Math.abs(particle.targetX - particle.x);
            const dy = Math.abs(particle.targetY - particle.y);

            return (
              particle.formed &&
              dx < 0.5 &&
              dy < 0.5
            );
          });

        // শেষ pair-এর সব marble স্থির হলেই animation বন্ধ হবে।
        if (stageIndex === 4 && allParticlesSettled) {
          setActiveStage(5);
          return;
        }

        animationFrame = requestAnimationFrame(render);
      };

      animationFrame = requestAnimationFrame(render);
    };

    void animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="particle-stage">
      <canvas ref={canvasRef} className="particle-canvas" />

      {/* FINISH MESSAGE */}
      {activeStage === 5 && (
        <div className="particle-finish-message">
          <span className="finish-eyebrow">
            THE FINAL RESULT
          </span>

          <h3>
            CRAFTING DIGITAL EXPERIENCES.
          </h3>

          <div className="finish-underline" />

          <p>
            Designed with creativity. Built with technology.
          </p>
        </div>
      )}

      <div className="particle-top-label">
        <span className="particle-live-dot" />

        {activeStage === 5
          ? "DIGITAL EXPERIENCE CREATED"
          : "TECHNOLOGY IN MOTION"}
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#08090d] py-24 text-white sm:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="about-bg-glow absolute left-[30%] top-[15%] h-[400px] w-[400px] rounded-full bg-[#8e1d42]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-[#6f1937]/10 blur-[120px]" />
        <div className="about-grid absolute inset-0 opacity-[0.035]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-16">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col gap-4 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#A52D50]" />
            <span className="text-[11px] font-semibold uppercase tracking-[4px] text-[#D77A96]">
              Get to know me
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-1.8px] sm:text-5xl lg:text-6xl">
            Behind the code,
            <span className="block text-white/35">
              there's a creative mind.
            </span>
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.4fr_0.75fr] lg:gap-8 xl:gap-12">
          {/* LEFT - About Content */}
          <div className="relative z-10 max-w-xl">
            <div className="mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-[#D77A96]" />

              <span className="text-xs font-medium uppercase tracking-[2.5px] text-white/45">
                A little about me
              </span>
            </div>

            <h3 className="mb-6 text-3xl font-semibold leading-[1.2] tracking-tight sm:text-4xl">
              Turning ideas into
              <span className="text-[#D77A96]">
                {" "}digital reality.
              </span>
            </h3>

            <p className="mb-5 text-sm leading-8 text-white/55 sm:text-[15px]">
              I'm a creative web developer passionate about building modern,
              responsive and meaningful digital experiences.
            </p>

            <p className="mb-8 text-sm leading-8 text-white/45 sm:text-[15px]">
              From designing beautiful interfaces to developing powerful
              backend systems, I enjoy every step of turning an idea into
              something people can actually use.
            </p>

            {/* Focus Areas */}
            <div className="mb-9 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A52D50]/30 bg-[#A52D50]/10">
                  <Code2 size={17} className="text-[#D77A96]" />
                </span>

                <div>
                  <p className="text-sm font-semibold text-white/85">
                    Clean & Scalable Code
                  </p>

                  <p className="text-xs text-white/35">
                    Building for performance
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A52D50]/30 bg-[#A52D50]/10">
                  <Layers3 size={17} className="text-[#D77A96]" />
                </span>

                <div>
                  <p className="text-sm font-semibold text-white/85">
                    Creative Problem Solving
                  </p>

                  <p className="text-xs text-white/35">
                    Design meets technology
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-[#A52D50]/60 px-6 py-3.5 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#A52D50]/10 hover:shadow-[0_8px_30px_rgba(165,45,80,0.15)]"
            >
              Let's Work Together

              <ArrowUpRight
                size={16}
                className="text-[#D77A96] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* MIDDLE - Particle Technology Animation */}
          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-white/35">
                My technology universe
              </span>

              <span className="flex items-center gap-2 text-[10px] text-[#D77A96]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D77A96]" />
                Creating something
              </span>
            </div>

            <TechnologyParticleAnimation />
          </div>

          {/* RIGHT - Statistics */}
          <div className="relative z-10">
            <div className="mb-7">
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[3px] text-[#D77A96]">
                The journey so far
              </span>

              <h3 className="text-2xl font-semibold tracking-tight">
                My Journey<span className="text-[#A52D50">.</span>
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/40">
                Every project is another opportunity to create something
                meaningful.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#A52D50]/40 hover:bg-[#A52D50]/[0.06] sm:p-5"
                >
                  <h4 className="text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#D77A96] sm:text-3xl">
                    {stat.value}
                  </h4>

                  <p className="mt-2 text-[11px] font-semibold text-white/75 sm:text-xs">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-[10px] text-white/35">
                    {stat.description}
                  </p>

                  <div className="mt-4 h-[2px] w-7 rounded-full bg-[#A52D50]/70 transition-all duration-300 group-hover:w-14" />
                </div>
              ))}
            </div>

            <Link
              href="#projects"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white/50 transition-colors hover:text-[#D77A96]"
            >
              Explore my projects
              <ArrowDownRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* ANIMATION STYLES */}
      <style jsx global>{`
        .about-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
        }

        .about-bg-glow {
          animation: aboutGlow 8s ease-in-out infinite alternate;
        }

        @keyframes aboutGlow {
          from {
            opacity: .5;
            transform: scale(.9);
          }

          to {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* PARTICLE STAGE */

        .particle-stage {
          position: relative;
          width: 100%;
          height: 480px;
          overflow: hidden;
          isolation: isolate;
          border: 1px solid rgba(215,122,150,.14);
          border-radius: 28px;
          background:
            radial-gradient(
              circle at 50% 38%,
              rgba(165,45,80,.12),
              transparent 55%
            ),
            #0d0b0e;
        }

        .particle-canvas {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
        }

        .particle-top-label {
          position: absolute;
          top: 23px;
          left: 0;
          z-index: 2;
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 9px;
          color: rgba(255,255,255,.4);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-align: center;
          pointer-events: none;
        }

        .particle-live-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #D77A96;
          box-shadow: 0 0 12px #D77A96;
          animation: particlePulse 1.5s ease-in-out infinite;
        }

        @keyframes particlePulse {
          50% {
            opacity: .4;
            transform: scale(.7);
          }
        }

        /* FINISH MESSAGE */

        .particle-finish-message {
          position: absolute;
          top: 76px;
          left: 0;
          z-index: 3;
          display: flex;
          width: 100%;
          flex-direction: column;
          align-items: center;
          padding: 0 14px;
          text-align: center;
          pointer-events: none;
          animation: finishReveal 1.1s cubic-bezier(.16, 1, .3, 1) both;
        }

        .finish-eyebrow {
          margin-bottom: 8px;
          color: #D77A96;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 2.8px;
          animation: finishTextReveal .8s ease both;
        }

        .particle-finish-message h3 {
          max-width: 420px;
          color: rgba(255,255,255,.9);
          font-size: clamp(13px, 2vw, 18px);
          font-weight: 700;
          line-height: 1.5;
          letter-spacing: 1px;
          text-shadow: 0 0 22px rgba(215,122,150,.15);
        }

        .finish-underline {
          width: 0;
          height: 2px;
          margin-top: 9px;
          border-radius: 10px;
          background: linear-gradient(
            90deg,
            transparent,
            #A52D50,
            #F0A7BD,
            #A52D50,
            transparent
          );
          box-shadow: 0 0 12px rgba(215,122,150,.4);
          animation: finishLineReveal .9s ease .35s forwards;
        }

        .particle-finish-message p {
          margin-top: 9px;
          color: rgba(255,255,255,.4);
          font-size: 9px;
          letter-spacing: .35px;
          animation: finishTextReveal .8s ease .55s both;
        }

        @keyframes finishReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
            filter: blur(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes finishTextReveal {
          from {
            opacity: 0;
            transform: translateY(7px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes finishLineReveal {
          from {
            width: 0;
          }

          to {
            width: 105px;
          }
        }

        /* RESPONSIVE */

        @media (max-width: 640px) {
          .particle-stage {
            height: 380px;
            border-radius: 20px;
          }

          .particle-top-label {
            font-size: 8px;
            letter-spacing: 1.8px;
          }

          .particle-finish-message {
            top: 68px;
          }

          .particle-finish-message p {
            font-size: 8px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .about-bg-glow,
          .particle-live-dot,
          .particle-finish-message,
          .finish-eyebrow,
          .finish-underline,
          .particle-finish-message p {
            animation: none;
          }

          .finish-underline {
            width: 105px;
          }
        }
      `}</style>
    </section>
  );
}
