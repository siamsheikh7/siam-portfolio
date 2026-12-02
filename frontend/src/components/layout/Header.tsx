
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  {
    label: "GitHub",
    href: "https://github.com/siamsheikh7",
    external: true,
  },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Active navigation section
  useEffect(() => {
    const sections = navigation
      .filter((item) => !item.external)
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Prevent background scrolling on mobile menu
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close mobile menu when screen becomes desktop-sized
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-white/10 bg-[#08090d]/85 shadow-lg shadow-black/10 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10 xl:px-16">

        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="text-[30px] font-black tracking-[-2px] text-white">
            SS<span className="text-blue-500">.</span>
          </span>

          <span className="hidden border-l border-white/15 pl-3 text-[11px] font-medium uppercase tracking-[2px] text-white/50 sm:block">
            Portfolio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 md:flex lg:gap-4 xl:gap-6 2xl:gap-8">
          {navigation.map((item) => {
            const isActive =
              !item.external && activeSection === item.href.slice(1);

            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`group relative flex shrink-0 items-center gap-1 py-2 text-[10px] font-medium transition-colors sm:text-[11px] lg:text-[12px] ${
                  isActive
                    ? "text-white"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {item.label}

                {item.external && (
                  <ArrowUpRight
                    size={11}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}

                {!item.external && (
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-blue-500 transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="text-[12px] font-medium text-white/60 transition-colors hover:text-white"
          >
            Login
          </Link>

          <Link
            href="#contact"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-3 text-[11px] font-semibold text-black transition-all duration-300 hover:border-blue-400 hover:bg-blue-500 hover:text-white xl:px-5"
          >
            Let's Talk

            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {isMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-50 bg-[#08090d] transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-center overflow-y-auto px-8 pb-10 pt-24 sm:px-14">

          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[4px] text-blue-400">
            Navigation
          </p>

          <nav className="flex flex-col">
            {navigation.map((item, index) => {
              const isActive =
                !item.external && activeSection === item.href.slice(1);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={
                    item.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={closeMenu}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className={`group flex items-center justify-between border-b border-white/10 py-4 text-[25px] font-medium tracking-tight transition-colors sm:text-[32px] ${
                    isActive
                      ? "text-white"
                      : "text-white/45 hover:text-white"
                  }`}
                  style={{
                    transitionDelay: isMenuOpen
                      ? `${index * 45}ms`
                      : "0ms",
                  }}
                >
                  <span>{item.label}</span>

                  <ArrowUpRight
                    size={20}
                    className="text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="mt-10 flex items-center gap-6">
            <Link
              href="/login"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              Login
            </Link>

            <Link
              href="#contact"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-blue-500 hover:text-white"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between pt-12">
            <span className="text-[10px] uppercase tracking-[2px] text-white/30">
              Siam Sheikh © 2026
            </span>

            <span className="text-[10px] uppercase tracking-[2px] text-white/30">
              Creative Developer
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
