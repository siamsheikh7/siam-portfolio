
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

// =============================================
// TECHNOLOGIES — 4 ICONS, 2 PHASES
// =============================================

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
];

const stats = [
  {
    value: "5+",
    label: "Years of Experience",
    description: "Building for the web",
  },
  {
    value: "41+",
    label: "Projects Completed",
    description: "Ideas turned into products",
  },
  {
    value: "26+",
    label: "Development",
    description: "Frontend to backend",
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

// =============================================
// TECHNOLOGY PARTICLE ANIMATION
// =============================================

function TechnologyParticleAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;

    const ctx = canvas?.getContext("2d", {
      alpha: true,
    });

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;

    let animationFrame = 0;
    let currentStage = -1;

    const particles: MarbleParticle[] = [];
    let imagesCache: HTMLImageElement[] = [];

    let disposed = false;
    let isVisible = false;
    let isFinished = false;
    let imagesReady = false;

    let elapsedBeforePause = 0;
    let runStartedAt = 0;

    let backgroundGlow: CanvasGradient | null = null;

    // =========================================
    // ANIMATION SETTINGS
    // =========================================

    const TOTAL_STAGES = 2;

    // Each phase gets 8.5 seconds.
    const STAGE_DURATION = 8500;

    // Icons remain visible before particles fall.
    const ICON_HOLD = 1300;

    const MAX_PARTICLES = 1600;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // =========================================
    // CANVAS RESIZE
    // =========================================

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      const canvasWidth = Math.round(width * dpr);
      const canvasHeight = Math.round(height * dpr);

      if (
        canvas.width !== canvasWidth ||
        canvas.height !== canvasHeight
      ) {
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      backgroundGlow = ctx.createRadialGradient(
        width / 2,
        height * 0.38,
        5,
        width / 2,
        height * 0.38,
        width * 0.55
      );

      backgroundGlow.addColorStop(
        0,
        "rgba(165,45,80,0.08)"
      );

      backgroundGlow.addColorStop(
        1,
        "rgba(165,45,80,0)"
      );
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    // =========================================
    // IMAGE LOADING
    // =========================================

    const loadImage = (src: string) =>
      new Promise<HTMLImageElement>((resolve) => {
        const image = new Image();

        image.crossOrigin = "anonymous";

        image.onload = () => resolve(image);
        image.onerror = () => resolve(image);

        image.src = src;
      });

    const imagePromises = technologyPairs
      .flat()
      .map((tech) => loadImage(tech.icon));

    // =========================================
    // FULL WEBSITE DESIGN
    // =========================================

    const createWebsiteTargets = (
      half: "top" | "bottom"
    ) => {
      const offscreen = document.createElement("canvas");

      const offCtx = offscreen.getContext("2d", {
        willReadFrequently: true,
      });

      if (!offCtx) return [];

      const w = 300;
      const h = 180;

      offscreen.width = w;
      offscreen.height = h;

      // Website browser frame.
      offCtx.lineWidth = 2;
      offCtx.strokeStyle = "#A52D50";

      offCtx.strokeRect(4, 4, 292, 172);

      // Browser header.
      offCtx.fillStyle = "#A52D50";
      offCtx.fillRect(5, 5, 290, 19);

      // Browser dots.
      for (let i = 0; i < 3; i++) {
        offCtx.beginPath();

        offCtx.arc(
          16 + i * 12,
          14,
          2.5,
          0,
          Math.PI * 2
        );

        offCtx.fillStyle = "#F5F5F5";
        offCtx.fill();
      }

      // =======================================
      // HERO SECTION
      // =======================================

      offCtx.fillStyle = "#D49AAA";

      offCtx.fillRect(24, 37, 70, 3);
      offCtx.fillRect(24, 49, 120, 7);
      offCtx.fillRect(24, 62, 100, 7);

      offCtx.fillStyle = "#A52D50";

      offCtx.fillRect(24, 81, 58, 15);

      // Hero image / visual.
      offCtx.strokeStyle = "#A52D50";
      offCtx.strokeRect(202, 35, 70, 64);

      offCtx.fillStyle = "#D49AAA";
      offCtx.fillRect(212, 45, 50, 44);

      // Small image detail.
      offCtx.fillStyle = "#A52D50";
      offCtx.fillRect(220, 53, 12, 12);

      offCtx.fillStyle = "#F5F5F5";
      offCtx.fillRect(238, 73, 16, 5);

      // =======================================
      // CONTENT SECTION
      // =======================================

      offCtx.fillStyle = "#D49AAA";
      offCtx.fillRect(24, 108, 100, 4);

      // Three feature cards.
      for (let i = 0; i < 3; i++) {
        const x = 24 + i * 88;

        offCtx.strokeStyle = "#A52D50";
        offCtx.strokeRect(x, 120, 72, 31);

        offCtx.fillStyle = "#A52D50";
        offCtx.fillRect(x + 8, 127, 20, 3);

        offCtx.fillStyle = "#D49AAA";
        offCtx.fillRect(x + 8, 136, 48, 3);
      }

      // =======================================
      // FOOTER SECTION
      // =======================================

      offCtx.strokeStyle = "#A52D50";

      offCtx.beginPath();
      offCtx.moveTo(24, 161);
      offCtx.lineTo(276, 161);
      offCtx.stroke();

      offCtx.fillStyle = "#A52D50";

      offCtx.fillRect(24, 168, 45, 3);
      offCtx.fillRect(235, 168, 41, 3);

      // =======================================
      // SPLIT WEBSITE INTO TWO HALVES
      // =======================================

      const imageData = offCtx.getImageData(
        0,
        0,
        w,
        h
      );

      const targets: { x: number; y: number }[] = [];

      const scale = Math.min(width / 340, 1.25);

      const offsetX = width / 2 - (w * scale) / 2;

      const offsetY = height * 0.42;

      const middleY = h / 2;

      for (let y = 0; y < h; y += 3) {
        for (let x = 0; x < w; x += 3) {
          // Phase 1 builds the top 50%.
          if (half === "top" && y >= middleY) {
            continue;
          }

          // Phase 2 builds the bottom 50%.
          if (half === "bottom" && y < middleY) {
            continue;
          }

          const pixel = (y * w + x) * 4;

          if (imageData.data[pixel + 3] < 70) {
            continue;
          }

          if (Math.random() > 0.82) {
            continue;
          }

          targets.push({
            x: offsetX + x * scale,
            y: offsetY + y * scale,
          });
        }
      }

      return targets;
    };

    // =========================================
    // TECHNOLOGY ICON PARTICLES
    // =========================================

    const createIconParticles = (
      images: HTMLImageElement[],
      pairIndex: number
    ) => {
      const pair = technologyPairs[pairIndex];

      if (!pair) return;

      const iconSize = Math.min(112, width * 0.23);

      // First phase targets the top half.
      // Second phase targets the bottom half.
      const websiteTargets = createWebsiteTargets(
        pairIndex === 0 ? "top" : "bottom"
      );

      if (!websiteTargets.length) return;

      const centers = [
        {
          x: width * 0.34,
          y: height * 0.29,
        },
        {
          x: width * 0.66,
          y: height * 0.29,
        },
      ];

      pair.forEach((tech, index) => {
        if (particles.length >= MAX_PARTICLES) return;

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

          const imageData = offCtx.getImageData(
            0,
            0,
            100,
            100
          );

          const center = centers[index];

          for (let y = 0; y < 100; y += 3) {
            if (particles.length >= MAX_PARTICLES) break;

            for (let x = 0; x < 100; x += 3) {
              if (particles.length >= MAX_PARTICLES) break;

              const pixel = (y * 100 + x) * 4;

              const alpha =
                imageData.data[pixel + 3] / 255;

              if (
                alpha < 0.3 ||
                Math.random() > 0.82
              ) {
                continue;
              }

              const px =
                center.x + ((x - 50) / 100) * iconSize;

              const py =
                center.y + ((y - 50) / 100) * iconSize;

              const target =
                websiteTargets[
                  Math.floor(
                    Math.random() * websiteTargets.length
                  )
                ];

              if (!target) continue;

              particles.push({
                x: px,
                y: py,

                targetX: target.x,
                targetY: target.y,

                vx: 0,
                vy: 0,

                radius: 0.35 + Math.random() * 0.45,

                alpha,

                color: "#A52D50",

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

    // =========================================
    // PARTICLE RENDERING
    // =========================================

    const drawParticles = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      if (backgroundGlow) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = backgroundGlow;
        ctx.fillRect(0, 0, width, height);
      }

      particles.forEach((particle) => {
        const particleStageTime =
          elapsed - particle.stage * STAGE_DURATION;

        // Wait before particles start falling.
        if (
          !particle.falling &&
          !particle.formed &&
          particleStageTime >= ICON_HOLD + particle.delay
        ) {
          particle.falling = true;
        }

        // Particle movement.
        if (particle.falling && !particle.formed) {
          particle.vy += 0.055;

          particle.vy = Math.min(particle.vy, 3.8);

          particle.x += particle.vx;
          particle.y += particle.vy;

          // Move toward the website target.
          particle.x +=
            (particle.targetX - particle.x) * 0.009;

          if (particle.y >= particle.targetY) {
            particle.y = particle.targetY;

            particle.vy = 0;
            particle.vx = 0;

            particle.formed = true;
            particle.falling = false;
          }
        }

        // Smooth final positioning.
        if (particle.formed) {
          const dx = particle.targetX - particle.x;
          const dy = particle.targetY - particle.y;

          particle.x += dx * 0.12;
          particle.y += dy * 0.12;

          if (
            Math.abs(dx) < 0.5 &&
            Math.abs(dy) < 0.5
          ) {
            particle.x = particle.targetX;
            particle.y = particle.targetY;
          }
        }

        // Marble particle.
        ctx.globalAlpha = particle.alpha;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // Small marble highlight.
        ctx.globalAlpha = particle.alpha * 0.75;

        ctx.fillStyle = "#FFEAF0";

        ctx.beginPath();

        ctx.arc(
          particle.x - particle.radius * 0.32,
          particle.y - particle.radius * 0.32,
          Math.max(0.12, particle.radius * 0.3),
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    // =========================================
    // CHECK PARTICLE COMPLETION
    // =========================================

    const isAllParticlesSettled = () => {
      return particles.every((particle) => {
        const dx = Math.abs(
          particle.targetX - particle.x
        );

        const dy = Math.abs(
          particle.targetY - particle.y
        );

        return (
          particle.formed &&
          dx < 0.5 &&
          dy < 0.5
        );
      });
    };

    // =========================================
    // ANIMATION LOOP
    // =========================================

    const render = (now: number) => {
      if (
        disposed ||
        !isVisible ||
        isFinished ||
        !imagesReady
      ) {
        return;
      }

      const elapsed =
        elapsedBeforePause + (now - runStartedAt);

      // Only two stages:
      // 0 = React + Next.js
      // 1 = TypeScript + Tailwind CSS
      const stageIndex = Math.min(
        TOTAL_STAGES - 1,
        Math.floor(elapsed / STAGE_DURATION)
      );

      if (stageIndex !== currentStage) {
        currentStage = stageIndex;

        createIconParticles(imagesCache, stageIndex);

        setActiveStage(stageIndex);
      }

      drawParticles(elapsed);

      const allParticlesSettled =
        particles.length > 0 &&
        isAllParticlesSettled();

      const noParticlesAvailable =
        particles.length === 0 &&
        elapsed >= TOTAL_STAGES * STAGE_DURATION;

      // Finish only after the second phase.
      if (
        stageIndex === TOTAL_STAGES - 1 &&
        (allParticlesSettled || noParticlesAvailable)
      ) {
        isFinished = true;

        setActiveStage(2);

        return;
      }

      animationFrame = requestAnimationFrame(render);
    };

    // =========================================
    // VISIBILITY MANAGEMENT
    // =========================================

    const pauseAnimation = () => {
      if (!isVisible || isFinished) return;

      isVisible = false;

      elapsedBeforePause +=
        performance.now() - runStartedAt;

      cancelAnimationFrame(animationFrame);
    };

    const resumeAnimation = () => {
      if (
        disposed ||
        isVisible ||
        isFinished ||
        !imagesReady
      ) {
        return;
      }

      if (document.hidden) return;

      isVisible = true;

      runStartedAt = performance.now();

      animationFrame = requestAnimationFrame(render);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry) return;

        if (entry.isIntersecting) {
          resumeAnimation();
        } else {
          pauseAnimation();
        }
      },
      {
        threshold: 0.05,
      }
    );

    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseAnimation();
      } else {
        resumeAnimation();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    // =========================================
    // START ANIMATION AFTER IMAGES LOAD
    // =========================================

    const animate = async () => {
      imagesCache = await Promise.all(imagePromises);

      if (disposed) return;

      imagesReady = true;

      // Reduced motion support.
      if (prefersReducedMotion.matches) {
        setActiveStage(2);
        isFinished = true;
        return;
      }

      // IntersectionObserver will start the animation
      // when the canvas enters the viewport.
      resumeAnimation();
    };

    void animate();

    // =========================================
    // CLEANUP
    // =========================================

    return () => {
      disposed = true;

      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  return (
    <div className="particle-stage">
      <canvas
        ref={canvasRef}
        className="particle-canvas"
      />

      {activeStage === 2 && (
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

        {activeStage === 2
          ? "DIGITAL EXPERIENCE CREATED"
          : activeStage === 1
            ? "COMPLETING THE WEBSITE"
            : "TECHNOLOGY IN MOTION"}
      </div>
    </div>
  );
}

// =============================================
// ABOUT SECTION
// =============================================

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F5F5F5] py-20 text-[#351525] sm:py-28"
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="about-bg-glow absolute left-[30%] top-[15%] h-[400px] w-[400px] rounded-full bg-[#A52D50]/[0.08] blur-[130px]" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-[#D49AAA]/[0.14] blur-[120px]" />

        <div className="about-grid absolute inset-0 opacity-[0.045]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-16">
        {/* MAIN LAYOUT */}

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.4fr_0.75fr] lg:gap-8 xl:gap-12">
          {/* LEFT - ABOUT CONTENT */}

          <div className="relative z-10 max-w-xl">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles
                size={15}
                className="text-[#A52D50]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#351525]/55">
                A little about me
              </span>
            </div>

            <h3 className="mb-5 text-2xl font-semibold leading-[1.25] tracking-tight text-[#351525] sm:text-[28px]">
              Turning ideas into
              <span className="text-[#A52D50]">
                {" "}digital reality.
              </span>
            </h3>

            <p className="mb-4 text-[13px] leading-7 text-[#351525]/70 sm:text-sm">
              I&apos;m a creative web developer passionate about building modern,
              responsive and meaningful digital experiences.
            </p>

            <p className="mb-7 text-[13px] leading-7 text-[#351525]/55 sm:text-sm">
              From designing beautiful interfaces to developing powerful
              backend systems, I enjoy every step of turning an idea into
              something people can actually use.
            </p>

            {/* FOCUS AREAS */}

            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A52D50]/15 bg-[#A52D50]/[0.07]">
                  <Code2
                    size={16}
                    className="text-[#A52D50]"
                  />
                </span>

                <div>
                  <p className="text-[13px] font-semibold text-[#351525]">
                    Clean & Scalable Code
                  </p>

                  <p className="text-[11px] text-[#351525]/50">
                    Building for performance
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#A52D50]/15 bg-[#A52D50]/[0.07]">
                  <Layers3
                    size={16}
                    className="text-[#A52D50]"
                  />
                </span>

                <div>
                  <p className="text-[13px] font-semibold text-[#351525]">
                    Creative Problem Solving
                  </p>

                  <p className="text-[11px] text-[#351525]/50">
                    Design meets technology
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-[#A52D50]/35 bg-[#A52D50]/[0.04] px-5 py-3 text-[11px] font-semibold tracking-wide text-[#351525] transition-all duration-300 hover:-translate-y-1 hover:border-[#A52D50] hover:bg-[#A52D50]/[0.09] hover:shadow-[0_8px_30px_rgba(165,45,80,0.10)]"
            >
              Let&apos;s Work Together

              <ArrowUpRight
                size={15}
                className="text-[#A52D50] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* MIDDLE - PARTICLE ANIMATION */}

          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#351525]/45">
                My technology universe
              </span>

              <span className="flex items-center gap-2 text-[10px] font-medium text-[#A52D50]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A52D50]" />
                Creating something
              </span>
            </div>

            <TechnologyParticleAnimation />
          </div>

          {/* RIGHT - STATISTICS */}

          <div className="relative z-10">
            <div className="mb-6">
              <span className="mb-3 block text-[9px] font-bold uppercase tracking-[2.8px] text-[#A52D50]">
                The journey so far
              </span>

              <h3 className="text-xl font-semibold tracking-tight text-[#351525]">
                My Journey<span className="text-[#A52D50]">.</span>
              </h3>

              <p className="mt-2 text-[11px] leading-6 text-[#351525]/55">
                Every project is another opportunity to create something
                meaningful.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-[#351525]/[0.08] bg-white/65 p-4 shadow-[0_4px_20px_rgba(53,21,37,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A52D50]/25 hover:bg-white hover:shadow-[0_12px_30px_rgba(53,21,37,0.07)] sm:p-5"
                >
                  <h4 className="text-2xl font-semibold tracking-tight text-[#351525] transition-colors duration-300 group-hover:text-[#A52D50] sm:text-[28px]">
                    {stat.value}
                  </h4>

                  <p className="mt-2 text-[11px] font-semibold text-[#351525]/85 sm:text-xs">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-[10px] text-[#351525]/45">
                    {stat.description}
                  </p>

                  <div className="mt-4 h-[2px] w-7 rounded-full bg-[#A52D50]/50 transition-all duration-300 group-hover:w-14 group-hover:bg-[#A52D50]" />
                </div>
              ))}
            </div>

            <Link
              href="#projects"
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-[#351525]/55 transition-colors hover:text-[#A52D50]"
            >
              Explore my projects
              <ArrowDownRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* ANIMATION STYLES */}

      <style jsx global>{`
        .about-grid {
          background-image:
            linear-gradient(rgba(53,21,37,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(53,21,37,.07) 1px, transparent 1px);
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

        /* DARK PARTICLE STAGE */

        .particle-stage {
          position: relative;
          width: 100%;
          height: 480px;
          overflow: hidden;
          isolation: isolate;
          border: 1px solid rgba(212,154,170,.2);
          border-radius: 26px;
          background:
            radial-gradient(
              circle at 50% 38%,
              rgba(165,45,80,.22),
              transparent 58%
            ),
            linear-gradient(145deg, #21151D, #100D11 75%);
          box-shadow:
            0 18px 50px rgba(53,21,37,.16),
            inset 0 1px 0 rgba(255,255,255,.06);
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
          color: rgba(255,255,255,.55);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.3px;
          text-align: center;
          pointer-events: none;
        }

        .particle-live-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #A52D50;
          box-shadow: 0 0 10px rgba(165,45,80,.4);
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
          color: #D49AAA;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 2.8px;
          animation: finishTextReveal .8s ease both;
        }

        .particle-finish-message h3 {
          max-width: 420px;
          color: rgba(255,255,255,.94);
          font-size: clamp(13px, 2vw, 18px);
          font-weight: 700;
          line-height: 1.5;
          letter-spacing: 1px;
          text-shadow: 0 0 22px rgba(215,122,150,.2);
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
            #D49AAA,
            #A52D50,
            transparent
          );
          box-shadow: 0 0 12px rgba(165,45,80,.2);
          animation: finishLineReveal .9s ease .35s forwards;
        }

        .particle-finish-message p {
          margin-top: 9px;
          color: rgba(255,255,255,.5);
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
