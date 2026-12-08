
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "GitHub",
    href: "https://github.com/siamsheikh7",
    external: true,
  },
];

const observedSections = ["home", "about", "projects", "services", "testimonials", "contact"];

function isNavigationItemActive(
  href: string,
  pathname: string,
  activeSection: string | null
) {
  if (pathname === "/") {
    return activeSection === (href === "/" ? "home" : href.slice(1));
  }

  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const burgundy = "#A52D50";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = observedSections
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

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
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (mediaQuery.matches) setIsMenuOpen(false);
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        isScrolled
          ? "border-white/[0.08] bg-[#08090d]/85 shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10 xl:px-16">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="text-[30px] font-black tracking-[-2px] text-white transition-transform duration-300 group-hover:scale-[1.04]">
            SS<span style={{ color: burgundy }}>.</span>
          </span>

          <span className="hidden border-l border-white/15 pl-3 text-[11px] font-semibold uppercase tracking-[2.5px] text-white/45 sm:block">
            Portfolio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 md:flex lg:gap-5 xl:gap-7 2xl:gap-8">
          {navigation.map((item) => {
            const isActive =
              !item.external &&
              isNavigationItemActive(item.href, pathname, activeSection);

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={`group relative flex shrink-0 items-center gap-1.5 py-3 text-[12px] font-semibold tracking-[0.15px] transition-all duration-300 lg:text-[12.5px] xl:text-[13px] ${
                  isActive
                    ? "text-white"
                    : "text-white/55 hover:text-white"
                }`}
                style={{
                  ["--menu-accent" as string]: burgundy,
                }}
              >
                <span className="transition-colors duration-300 group-hover:text-[var(--menu-accent)]">
                  {item.label}
                </span>

                {item.external && (
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.8}
                    className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--menu-accent)]"
                  />
                )}

                {!item.external && (
                  <>
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                      style={{ backgroundColor: burgundy }}
                    />
                    {isActive && (
                      <span
                        className="absolute -bottom-0.5 left-1/2 h-2 w-8 -translate-x-1/2 rounded-full blur-md"
                        style={{ backgroundColor: `${burgundy}70` }}
                      />
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <Link
            href="/admin/login"
            className="text-[12px] font-semibold tracking-wide text-white/55 transition-colors duration-300 hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/contact"
            className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white px-5 py-3 text-[12px] font-bold tracking-wide text-black shadow-[0_4px_20px_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A52D50] hover:bg-transparent hover:text-[#D77A96] hover:shadow-[0_6px_24px_rgba(165,45,80,0.16)]"
          >
            <span>Let&apos;s Talk</span>

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-[#A52D50]/70 hover:text-[#D77A96] hover:bg-white/10 md:hidden"
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-50 bg-[#08090d] transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center overflow-y-auto px-8 pb-10 pt-24 sm:px-14">

          <p
            className="mb-8 text-[10px] font-bold uppercase tracking-[4px]"
            style={{ color: "#D77A96" }}
          >
            Navigation
          </p>

          <nav className="flex flex-col">
            {navigation.map((item, index) => {
              const isActive =
                !item.external &&
                isNavigationItemActive(item.href, pathname, activeSection);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={closeMenu}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className={`group flex items-center justify-between border-b border-white/[0.08] py-4 text-[25px] font-medium tracking-tight transition-colors sm:text-[32px] ${
                    isActive
                      ? "text-white"
                      : "text-white/45 hover:text-white"
                  }`}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 45}ms` : "0ms",
                  }}
                >
                  <span className="transition-colors duration-300 group-hover:text-[#D77A96]">
                    {item.label}
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A52D50]"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="mt-10 flex items-center gap-6">
            <Link
              href="/admin/login"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="group flex items-center gap-2 rounded-full border border-white/20 bg-white px-5 py-3 text-sm font-bold text-black transition-all duration-300 hover:border-[#A52D50] hover:bg-transparent hover:text-[#D77A96]"
            >
              Let&apos;s Talk
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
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
