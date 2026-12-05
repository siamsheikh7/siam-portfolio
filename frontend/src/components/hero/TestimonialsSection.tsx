
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Quote,
  Rocket,
  Smile,
  Trophy,
  Star,
} from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Rahman",
    role: "Marketing Manager",
    company: "DreamCare",
    initials: "AR",
    review:
      "Absolutely amazing work! The website exceeded our expectations, and the communication throughout the project was excellent.",
  },
  {
    name: "Rakib Hasan",
    role: "Project Director",
    company: "NextGen",
    initials: "RH",
    review:
      "Professional, reliable and highly skilled. The attention to detail and commitment to delivering quality work made a real difference.",
  },
];

const featuredReviews = [
  {
    quote:
      "Working with this developer was a fantastic experience. The attention to detail, modern design, and professionalism made the entire process smooth.",
    name: "Tanvir Ahmed",
    role: "CEO",
    company: "TechNova",
  },
  {
    quote:
      "A thoughtful approach to development, excellent communication, and a strong focus on quality. The final result was exactly what we needed.",
    name: "Client Name",
    role: "Business Owner",
    company: "Company",
  },
  {
    quote:
      "The project was handled with care from start to finish. Clean implementation, creative ideas, and a polished final experience.",
    name: "Client Name",
    role: "Founder",
    company: "Company",
  },
  {
    quote:
      "Great attention to detail and a professional working approach. I appreciated the focus on both design and functionality.",
    name: "Client Name",
    role: "Product Manager",
    company: "Company",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-1 text-[#E9A33B]" aria-label="Sample rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={17}
          fill="currentColor"
          strokeWidth={1}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const currentReview = featuredReviews[activeReview];

  const previousReview = () => {
    setActiveReview((current) =>
      current === 0 ? featuredReviews.length - 1 : current - 1
    );
  };

  const nextReview = () => {
    setActiveReview((current) =>
      current === featuredReviews.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`testimonial-section relative isolate overflow-hidden bg-[#F5F5F5] px-5 py-20 text-[#351525] sm:px-8 sm:py-24 lg:px-12 lg:py-28 ${
        isVisible ? "is-visible" : ""
      }`}
    >
      {/* Background decoration */}
      <div className="testimonial-orb testimonial-orb-one" />
      <div className="testimonial-orb testimonial-orb-two" />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        {/* Heading */}
        <div className="testimonial-reveal mb-12 text-center lg:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9AAB9] px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-[#8B2448] sm:text-[11px]">
            <Star size={14} fill="currentColor" />
            CLIENT REVIEWS
          </div>

          <h2 className="font-serif text-[clamp(32px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.055em] text-[#21121A]">
            What My Clients{" "}
            <span className="text-[#92264B]">Say</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[580px] text-[13px] leading-7 text-[#75636C] sm:text-[16px]">
            Feedback and experiences from people who trusted my work.
          </p>

          <div className="mx-auto mt-6 flex w-[180px] items-center gap-3">
            <span className="h-px flex-1 bg-[#D9AAB9]" />
            <span className="text-[20px] text-[#8B2448]">✦</span>
            <span className="h-px flex-1 bg-[#D9AAB9]" />
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Featured review */}
          <article className="featured-review testimonial-reveal group relative min-h-[430px] overflow-hidden rounded-[26px] bg-gradient-to-br from-[#801A42] via-[#52142F] to-[#300D20] text-white shadow-[0_20px_50px_rgba(74,16,42,0.16)] sm:min-h-[455px]">
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -left-20 top-10 h-[340px] w-[340px] rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -left-8 top-24 h-[260px] w-[260px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 right-[-50px] h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-[45%] bg-gradient-to-l from-[#160711]/20 to-transparent" />

            <div className="relative z-10 grid h-full min-h-[430px] grid-cols-1 sm:min-h-[455px] sm:grid-cols-[0.9fr_1.1fr]">
              {/* Portrait */}
              <div className="portrait-area relative flex min-h-[260px] items-end justify-center overflow-hidden sm:min-h-full">
                <div className="pointer-events-none absolute bottom-[-30px] left-1/2 h-[270px] w-[270px] -translate-x-1/2 rounded-full bg-[#D49AAA]/20 blur-3xl" />

                <img
                  src="/images/portrait-burgundy.png"
                  alt="Portfolio owner"
                  className="featured-portrait relative z-10 h-[290px] max-w-none object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.25)] sm:h-[390px] lg:h-[430px]"
                />

                <div className="absolute bottom-5 left-6 z-20 flex gap-2 sm:bottom-7">
                  {featuredReviews.map((review, index) => (
                    <button
                      key={review.name + index}
                      type="button"
                      onClick={() => setActiveReview(index)}
                      aria-label={`Show featured review ${index + 1}`}
                      aria-pressed={activeReview === index}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeReview === index
                          ? "w-7 bg-[#F17B9B]"
                          : "w-2.5 border border-white/60 bg-transparent hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Review content */}
              <div className="relative flex flex-col justify-center px-6 pb-8 pt-2 sm:px-7 sm:py-10 lg:px-9">
                <Quote
                  size={46}
                  fill="currentColor"
                  className="quote-mark mb-4 rotate-180 text-[#E8789B]"
                  strokeWidth={1}
                />

                <div key={activeReview} className="review-content">
                  <p className="max-w-[470px] font-serif text-[14px] leading-[1.55] text-[#FFF6F8] sm:text-[14px] lg:text-[20px]">
                    {currentReview.quote}
                  </p>

                  <p className="mt-3 font-serif text-[16px] font-semibold italic text-[#F17B9B]">
                    Highly recommended!
                  </p>
                </div>

                <div className="my-6 h-px w-20 bg-[#E8789B]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#FFF5F7] font-serif text-[25px] font-bold text-[#741B3D]">
                    {currentReview.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-serif text-[19px] font-bold sm:text-[21px]">
                      {currentReview.name}
                    </h3>
                    <p className="mt-1 text-[12px] text-[#E8C8D3]">
                      {currentReview.role}, {currentReview.company}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <Stars />
                </div>

                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Next featured testimonial"
                  className="absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:rotate-45 hover:border-[#F17B9B] hover:bg-[#F17B9B] hover:text-[#351525]"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </article>

          {/* Smaller reviews */}
          <div className="flex flex-col gap-5">
            {testimonials.map((testimonial, index) => (
              <article
                key={testimonial.name}
                className={`secondary-review testimonial-reveal group flex flex-1 flex-col justify-center rounded-[25px] border border-[#EAD7DE] bg-white/75 p-6 shadow-[0_12px_30px_rgba(53,21,37,0.055)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D49AAA] hover:bg-white sm:p-7 ${
                  index === 1 ? "testimonial-delay-two" : "testimonial-delay-one"
                }`}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  {/* Avatar */}
                  <div
                    className={`flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-[5px] border-[#F3E3E9] font-serif text-[24px] font-bold transition-transform duration-500 group-hover:scale-105 sm:h-[88px] sm:w-[88px] ${
                      index === 0
                        ? "bg-gradient-to-br from-[#F0C7D4] to-[#A52D50] text-white"
                        : "bg-gradient-to-br from-[#D8C2CB] to-[#6C344C] text-white"
                    }`}
                  >
                    {testimonial.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <Quote
                      size={30}
                      fill="currentColor"
                      className="mb-2 rotate-180 text-[#A52D50]"
                      strokeWidth={1}
                    />

                    <p className="font-serif text-[12px] leading-[1.65] text-[#49313D] sm:text-[14px]">
                      {testimonial.review}
                    </p>

                    <div className="mt-3">
                      <Stars />
                    </div>

                    <div className="mt-3">
                      <h3 className="font-serif text-[16px] font-bold text-[#351525]">
                        {testimonial.name}
                      </h3>
                      <p className="mt-1 text-[11px] text-[#806C76]">
                        {testimonial.role} · {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Statistics and controls */}
        <div className="testimonial-reveal mt-9 flex flex-col justify-between gap-7 border-b border-[#E5CDD5] pb-8 sm:flex-row sm:items-center lg:mt-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-7 lg:gap-10">
            <div className="flex items-center gap-3">
              <Smile size={36} strokeWidth={1.6} className="text-[#8B2448]" />
              <div>
                <p className="font-serif text-[30px] font-bold leading-none text-[#761D3E]">
                  5+
                </p>
                <p className="mt-1 text-[12px] text-[#66545D]">
                  Years Experience
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-l sm:border-[#D9AAB9] sm:pl-6">
              <BriefcaseBusiness
                size={34}
                strokeWidth={1.6}
                className="text-[#8B2448]"
              />
              <div>
                <p className="font-serif text-[30px] font-bold leading-none text-[#761D3E]">
                  Multiple
                </p>
                <p className="mt-1 text-[12px] text-[#66545D]">
                  Projects Delivered
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-l sm:border-[#D9AAB9] sm:pl-6">
              <Trophy size={36} strokeWidth={1.6} className="text-[#8B2448]" />
              <div>
                <p className="font-serif text-[30px] font-bold leading-none text-[#761D3E]">
                  Full-Stack
                </p>
                <p className="mt-1 text-[12px] text-[#66545D]">
                  Development Solutions
                </p>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={previousReview}
              aria-label="Previous featured testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9879D] text-[#7A2342] transition-all duration-300 hover:border-[#7A2342] hover:bg-[#7A2342] hover:text-white"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next featured testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8B2448] text-white transition-all duration-300 hover:scale-105 hover:bg-[#5C1734]"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="testimonial-reveal mt-9 flex justify-center">
          <Link
            href="/contact"
            className="cta-banner group relative flex w-full max-w-[790px] items-center justify-between gap-5 overflow-hidden rounded-full bg-gradient-to-r from-[#8A1745] via-[#681536] to-[#421126] px-4 py-4 text-white shadow-[0_14px_35px_rgba(74,16,42,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(74,16,42,0.23)] sm:px-10 sm:py-7"
          >
            <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border-[25px] border-white/[0.06] transition-transform duration-700 group-hover:scale-125" />

            <div className="relative z-10 flex min-w-0 items-center gap-4 sm:gap-6">
              <Rocket
                size={39}
                strokeWidth={1.5}
                className="shrink-0 text-[#F3B6C8] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

              <div className="min-w-0">
                <h3 className="font-serif text-[20px] font-bold sm:text-[26px]">
                  Let&apos;s Work Together
                </h3>
                <p className="mt-1 text-[11px] text-[#E9CFD8] sm:text-[13px]">
                  Turn your ideas into something extraordinary.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#681536] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F3B6C8]">
              <ArrowRight size={21} />
            </div>
          </Link>
        </div>
      </div>

      {/* Motion styles */}
      <style jsx>{`
        .testimonial-orb {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 9999px;
          filter: blur(1px);
        }

        .testimonial-orb-one {
          width: 230px;
          height: 230px;
          top: -135px;
          left: -100px;
          background: rgba(165, 45, 80, 0.12);
          animation: orbFloat 9s ease-in-out infinite alternate;
        }

        .testimonial-orb-two {
          width: 280px;
          height: 280px;
          right: -150px;
          bottom: -140px;
          background: rgba(212, 154, 170, 0.17);
          animation: orbFloat 11s ease-in-out infinite alternate-reverse;
        }

        .testimonial-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 800ms ease,
            transform 800ms cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .is-visible .testimonial-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        .testimonial-delay-one {
          transition-delay: 150ms;
        }

        .testimonial-delay-two {
          transition-delay: 300ms;
        }

        .featured-portrait {
          animation: portraitFloat 5s ease-in-out infinite;
          transform-origin: center bottom;
        }

        .quote-mark {
          animation: quoteIn 600ms ease both;
        }

        .review-content {
          animation: reviewIn 450ms ease both;
        }

        @keyframes portraitFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes orbFloat {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(18px, 22px, 0);
          }
        }

        @keyframes quoteIn {
          from {
            opacity: 0;
            transform: rotate(180deg) scale(0.7);
          }
          to {
            opacity: 1;
            transform: rotate(180deg) scale(1);
          }
        }

        @keyframes reviewIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-section *,
          .testimonial-section *::before,
          .testimonial-section *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }

          .testimonial-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
