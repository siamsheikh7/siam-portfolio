
"use client";

import Link from "next/link";
import { FormEvent } from "react";

const EMAIL = "siamsheikh2m02@gmail.com";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Web Development",
  "UI/UX Design",
  "Branding",
  "Digital Marketing",
  "Consulting",
];

function BrandMark() {
  return (
    <svg
      viewBox="0 0 150 125"
      className="footer-brand-mark"
      fill="none"
      aria-hidden="true"
    >
      <text
        x="13"
        y="105"
        fill="currentColor"
        fontFamily="Georgia, serif"
        fontSize="112"
        fontWeight="400"
      >
        S
      </text>
      <path
        d="M76 91C93 66 105 37 126 8C121 37 109 68 76 91Z"
        fill="#F5A0B5"
      />
      <path
        d="M82 80L116 29M91 66L105 66M101 51L116 53M109 39L123 40"
        stroke="#6D1735"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DecorativePlant({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 190 230"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M34 213C58 160 78 104 116 18"
        stroke="#D84D78"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M78 120C39 121 16 98 13 68C44 68 76 85 78 120Z"
        fill="#C52F60"
      />
      <path
        d="M78 120C45 103 30 84 13 68"
        stroke="#F18AA8"
        strokeWidth="1.5"
      />
      <path
        d="M96 83C85 47 98 22 126 8C140 39 126 70 96 83Z"
        fill="#D83D70"
      />
      <path
        d="M96 83C107 51 117 29 126 8"
        stroke="#F49AB2"
        strokeWidth="1.5"
      />
      <path
        d="M63 157C29 153 10 169 2 197C34 205 58 188 63 157Z"
        fill="#D63E70"
      />
      <path
        d="M63 157C38 177 20 188 2 197"
        stroke="#F49AB2"
        strokeWidth="1.5"
      />
      <path
        d="M112 127C117 93 141 77 171 82C171 114 148 135 112 127Z"
        fill="#E6537F"
      />
      <path
        d="M112 127C135 107 154 93 171 82"
        stroke="#F49AB2"
        strokeWidth="1.5"
      />
      <path
        d="M80 184C91 151 116 139 144 150C135 180 111 195 80 184Z"
        fill="#C92D61"
      />
      <path
        d="M80 184C104 169 125 158 144 150"
        stroke="#F49AB2"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SocialIcon({
  type,
}: {
  type: "github" | "linkedin" | "facebook" | "youtube" | "x";
}) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "github":
      return (
        <svg {...common}>
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.02.75 2.06V22c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.8H4.98V9.28h2.95v9.52ZM6.45 7.98a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19.02 18.8h-2.95v-4.63c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.71H9.82V9.28h2.83v1.3h.04c.39-.75 1.36-1.54 2.8-1.54 2.99 0 3.53 1.97 3.53 4.54v5.22Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.33-.14-2.53-.14-2.5 0-4.21 1.52-4.21 4.32V9.6H7.22v3.2h2.83V21h3.45Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.51A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.51 9.4.51 9.4.51s7.55 0 9.4-.51a3 3 0 0 0 2.1-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.6V8.4L15.8 12l-6.25 3.6Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.57 22H2.43l7.25-8.29L1.8 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.27 3.89H5.42L17.8 20Z" />
        </svg>
      );
  }
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m3.5 6 8.5 7 8.5-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.7 2.3a.8.8 0 0 0-.85-.18L2.6 9.4a1 1 0 0 0 .08 1.87l7.1 2.36 2.36 7.1a1 1 0 0 0 1.87.08l7.28-18.25a.8.8 0 0 0 .41-.26ZM12 12.6l-1.3 1.3-.9-2.7 8.1-5.4-5.9 6.8Z" />
    </svg>
  );
}

export default function Footer() {
  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("newsletter-email") || "").trim();

    if (!email) return;

    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(
      `Hello Siam,\n\nI would like to subscribe to your newsletter.\n\nMy email: ${email}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    event.currentTarget.reset();
  };

  const socialLinks = [
    {
      type: "github" as const,
      label: "GitHub",
      href: "https://github.com/siamsheikh7",
    },
    {
      type: "linkedin" as const,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/siam-sheikh/",
    },
    { type: "facebook" as const, label: "Facebook", href: "#" },
    { type: "youtube" as const, label: "YouTube", href: "#" },
    { type: "x" as const, label: "X", href: "#" },
  ];

  return (
    <footer className="portfolio-footer">
      {/* Newsletter */}
      <section className="footer-newsletter">
        <div className="newsletter-inner">
          <DecorativePlant className="newsletter-plant" />

          <div className="newsletter-copy">
            <span className="newsletter-eyebrow">LET&apos;S STAY IN TOUCH</span>
            <h2>Stay Connected</h2>
            <p>Get the latest updates, projects and insights.</p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-wrap">
              <span className="newsletter-mail-icon">
                <MailIcon />
              </span>
              <input
                type="email"
                name="newsletter-email"
                placeholder="Enter your email address"
                aria-label="Your email address"
                required
              />
              <button type="submit" className="newsletter-submit">
                <span>Subscribe</span>
                <SendIcon />
              </button>
            </div>
          </form>
        </div>

        <svg
          className="newsletter-wave"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 34C210 2 365 155 650 142C925 130 1135 10 1440 30V180H0V34Z"
            fill="#C63B68"
          />
          <path
            d="M0 51C210 18 365 169 650 157C925 145 1135 27 1440 47V180H0V51Z"
            fill="#4B071F"
          />
        </svg>
      </section>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-main-inner">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand-column">
              <Link href="/" className="footer-brand" aria-label="Siam Sheikh home">
                <BrandMark />
                <span className="footer-brand-name">Siam Sheikh</span>
              </Link>

              <p className="footer-role">Developer&nbsp; · &nbsp;Designer&nbsp; · &nbsp;Creator</p>

              <p className="footer-description">
                Turning ideas into digital experiences with passion and
                creativity.
              </p>

              <span className="footer-small-line" />

              <div className="footer-socials">
                {socialLinks.map((social) => (
                  <a
                    key={social.type}
                    href={social.href}
                    aria-label={social.label}
                    target={social.href === "#" ? undefined : "_blank"}
                    rel={social.href === "#" ? undefined : "noreferrer"}
                    onClick={(event) => {
                      if (social.href === "#") event.preventDefault();
                    }}
                  >
                    <SocialIcon type={social.type} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column footer-quick-links">
              <h3>Quick Links</h3>
              <ul>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      <span>{link.label}</span>
                      <span className="footer-link-arrow">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-column footer-services">
              <h3>Services</h3>
              <ul>
                {services.map((service) => (
                  <li key={service}>
                    <Link href="/services">{service}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-column footer-contact">
              <h3>Contact Info</h3>

              <div className="footer-contact-list">
                <a href={`mailto:${EMAIL}`} className="footer-contact-item">
                  <span className="contact-icon contact-envelope">
                    <MailIcon />
                  </span>
                  <span>{EMAIL}</span>
                </a>

                <div className="footer-contact-item">
                  <span className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a8 8 0 0 0-8 8c0 5.6 8 12 8 12s8-6.4 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
                    </svg>
                  </span>
                  <span>Dhaka, Bangladesh</span>
                </div>

                <a
                  href="https://www.linkedin.com/in/siam-sheikh/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-contact-item"
                >
                  <span className="contact-icon linkedin-contact-icon">
                    <SocialIcon type="linkedin" />
                  </span>
                  <span>/siam-sheikh</span>
                </a>
              </div>
            </div>
          </div>

          <DecorativePlant className="footer-main-plant" />

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="footer-bottom-line" />
            <p>© {new Date().getFullYear()} Siam Sheikh. All rights reserved.</p>
            <div className="footer-bottom-line" />

            <button
              type="button"
              className="back-to-top"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .portfolio-footer {
          position: relative;
          width: 100%;
          overflow: hidden;
          font-family: Georgia, "Times New Roman", serif;
          background: #4b071f;
          color: #fff0f3;
        }

        /* Newsletter area */
        .footer-newsletter {
          position: relative;
          z-index: 2;
          min-height: 330px;
          padding: 76px 6% 115px;
          color: #4b071f;
          background:
            radial-gradient(ellipse at 4% 15%, rgba(245, 245, 245, 0.8), transparent 14%),
            radial-gradient(ellipse at 33% 5%, rgba(245, 245, 245, 0.8), transparent 12%),
            linear-gradient(110deg, #fbe9ed 0%, #fff8f8 52%, #f8e2e8 100%);
        }

        .newsletter-inner {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: minmax(390px, 0.9fr) minmax(420px, 1.1fr);
          align-items: center;
          gap: 50px;
          width: min(1300px, 100%);
          margin: 0 auto;
        }

        .newsletter-copy {
          position: relative;
          z-index: 2;
          padding-left: 115px;
        }

        .newsletter-eyebrow {
          display: none;
          color: #a52d50;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .newsletter-copy h2 {
          margin: 0;
          color: #4b071f;
          font-size: clamp(42px, 4.1vw, 66px);
          font-weight: 600;
          letter-spacing: -2.5px;
          line-height: 1.12;
        }

        .newsletter-copy p {
          margin: 14px 0 0;
          color: #5a1a30;
          font-size: clamp(17px, 1.6vw, 25px);
          line-height: 1.45;
        }

        .newsletter-plant {
          position: absolute;
          top: -25px;
          left: -15px;
          width: 145px;
          height: 190px;
          transform: rotate(-8deg);
          filter: drop-shadow(0 12px 12px rgba(130, 20, 57, 0.12));
        }

        .newsletter-form {
          width: 100%;
        }

        .newsletter-input-wrap {
          display: flex;
          align-items: center;
          min-height: 88px;
          padding: 5px;
          border: 1.8px solid #d96c8c;
          border-radius: 60px;
          background: rgba(255, 248, 249, 0.78);
          box-shadow:
            0 12px 30px rgba(139, 31, 65, 0.08),
            inset 0 0 0 1px rgba(255, 255, 255, 0.65);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .newsletter-input-wrap:focus-within {
          border-color: #a52d50;
          box-shadow: 0 0 0 4px rgba(165, 45, 80, 0.09);
        }

        .newsletter-mail-icon {
          display: grid;
          flex: 0 0 72px;
          place-items: center;
          color: #6b1734;
        }

        .newsletter-mail-icon svg {
          width: 36px;
          height: 36px;
        }

        .newsletter-input-wrap input {
          min-width: 0;
          flex: 1;
          height: 66px;
          padding: 0 12px;
          border: 0;
          outline: 0;
          color: #4b071f;
          background: transparent;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 20px;
        }

        .newsletter-input-wrap input::placeholder {
          color: #6b263d;
          opacity: 0.95;
        }

        .newsletter-submit {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          gap: 15px;
          min-width: 230px;
          height: 76px;
          padding: 0 28px;
          border: 0;
          border-radius: 50px;
          color: #fff7f8;
          background: linear-gradient(115deg, #a91d49, #690c2d 90%);
          box-shadow: 0 12px 25px rgba(113, 12, 47, 0.24);
          cursor: pointer;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 22px;
          font-weight: 700;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .newsletter-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 30px rgba(113, 12, 47, 0.34);
        }

        .newsletter-submit svg {
          width: 25px;
          height: 25px;
        }

        .newsletter-wave {
          position: absolute;
          z-index: 1;
          right: 0;
          bottom: -1px;
          left: 0;
          display: block;
          width: 100%;
          height: 160px;
        }

        /* Main burgundy area */
        .footer-main {
          position: relative;
          z-index: 1;
          margin-top: -1px;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 78% 35%, rgba(133, 25, 62, 0.22), transparent 38%),
            radial-gradient(ellipse at 15% 90%, rgba(116, 14, 49, 0.24), transparent 42%),
            linear-gradient(115deg, #4b071f 0%, #520b27 48%, #43051b 100%);
        }

        .footer-main-inner {
          position: relative;
          width: min(1450px, 100%);
          margin: 0 auto;
          padding: 32px 5.8% 0;
        }

        .footer-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.22fr 0.8fr 0.92fr 1.25fr;
          gap: clamp(28px, 4vw, 68px);
          min-height: 425px;
          padding: 0 0 42px;
        }

        .footer-brand-column {
          min-width: 0;
        }

        .footer-brand {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          color: #f5a0b5;
          text-decoration: none;
        }

        .footer-brand-mark {
          display: block;
          width: 150px;
          height: 112px;
          margin-left: -5px;
          color: #f18eaa;
        }

        .footer-brand-name {
          margin-top: -2px;
          color: #fff0f3;
          font-size: 35px;
          line-height: 1.15;
        }

        .footer-role {
          margin: 5px 0 0;
          color: #e9b5c4;
          font-size: 17px;
          line-height: 1.5;
        }

        .footer-description {
          max-width: 300px;
          margin: 30px 0 0;
          color: #f4dce3;
          font-size: 20px;
          line-height: 1.42;
        }

        .footer-small-line {
          display: block;
          width: 84px;
          height: 1px;
          margin: 22px 0 23px;
          background: #f4b2c4;
          opacity: 0.9;
        }

        .footer-socials {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .footer-socials a {
          display: grid;
          width: 42px;
          height: 42px;
          place-items: center;
          border-radius: 50%;
          color: #4b071f;
          background: #f4b3c5;
          transition:
            transform 0.3s ease,
            color 0.3s ease,
            background 0.3s ease,
            box-shadow 0.3s ease;
        }

        .footer-socials a:hover {
          transform: translateY(-5px);
          color: #fff;
          background: #c63b68;
          box-shadow: 0 8px 20px rgba(15, 0, 7, 0.2);
        }

        .footer-socials svg {
          width: 21px;
          height: 21px;
        }

        .footer-column {
          position: relative;
          z-index: 2;
          padding-top: 62px;
        }

        .footer-column h3 {
          margin: 0 0 27px;
          color: #fff4f6;
          font-size: 31px;
          font-weight: 600;
          line-height: 1.2;
          white-space: nowrap;
        }

        .footer-column ul {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .footer-column li,
        .footer-column li a {
          color: #edcbd5;
          font-size: 20px;
          line-height: 1.35;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .footer-column li a:hover {
          color: #ff9fba;
        }

        .footer-quick-links li a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .footer-link-arrow {
          color: #f3a5ba;
          font-family: Arial, sans-serif;
          font-size: 29px;
          line-height: 0.8;
          transition: transform 0.25s ease;
        }

        .footer-quick-links li a:hover .footer-link-arrow {
          transform: translateX(5px);
        }

        .footer-services li a {
          display: inline-block;
        }

        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 21px;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 18px;
          min-width: 0;
          color: #edcbd5;
          font-size: 19px;
          line-height: 1.4;
          text-decoration: none;
          overflow-wrap: anywhere;
          transition: color 0.25s ease;
        }

        a.footer-contact-item:hover {
          color: #ff9fba;
        }

        .contact-icon {
          display: grid;
          flex: 0 0 32px;
          width: 32px;
          height: 32px;
          place-items: center;
          color: #f3a3b9;
        }

        .contact-icon svg {
          width: 28px;
          height: 28px;
        }

        .contact-envelope svg {
          width: 27px;
          height: 27px;
        }

        .linkedin-contact-icon svg {
          width: 26px;
          height: 26px;
        }

        .footer-main-plant {
          position: absolute;
          z-index: 1;
          top: 38px;
          right: -65px;
          width: 220px;
          height: 270px;
          opacity: 0.85;
          filter: drop-shadow(0 12px 20px rgba(15, 0, 7, 0.16));
          pointer-events: none;
        }

        .footer-bottom {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 30px;
          min-height: 105px;
          border-top: 1px solid rgba(247, 175, 194, 0.25);
        }

        .footer-bottom p {
          margin: 0;
          color: #f5e4e9;
          font-size: 19px;
          text-align: center;
        }

        .footer-bottom-line {
          width: 60px;
          height: 1px;
          background: #e99ab0;
          opacity: 0.85;
        }

        .back-to-top {
          position: absolute;
          top: 50%;
          right: 0;
          display: grid;
          width: 62px;
          height: 62px;
          place-items: center;
          border: 0;
          border-radius: 50%;
          color: #fff;
          background: #c63b68;
          cursor: pointer;
          transform: translateY(-50%);
          transition:
            background 0.25s ease,
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .back-to-top:hover {
          background: #e04c79;
          transform: translateY(calc(-50% - 4px));
          box-shadow: 0 9px 22px rgba(15, 0, 7, 0.22);
        }

        .back-to-top svg {
          width: 30px;
          height: 30px;
        }

        /* Tablet */
        @media (max-width: 1100px) {
          .footer-newsletter {
            padding-right: 5%;
            padding-left: 5%;
          }

          .newsletter-inner {
            grid-template-columns: 1fr 1.1fr;
            gap: 25px;
          }

          .newsletter-copy {
            padding-left: 90px;
          }

          .newsletter-plant {
            width: 120px;
          }

          .newsletter-input-wrap {
            min-height: 76px;
          }

          .newsletter-input-wrap input {
            font-size: 17px;
          }

          .newsletter-submit {
            min-width: 175px;
            height: 64px;
            gap: 10px;
            padding: 0 20px;
            font-size: 19px;
          }

          .footer-grid {
            grid-template-columns: 1.1fr 0.8fr 0.9fr 1.15fr;
            gap: 25px;
          }

          .footer-column h3 {
            font-size: 26px;
          }

          .footer-column li,
          .footer-column li a,
          .footer-contact-item {
            font-size: 17px;
          }

          .footer-description {
            font-size: 18px;
          }

          .footer-socials {
            gap: 12px;
          }

          .footer-socials a {
            width: 38px;
            height: 38px;
          }

          .footer-main-plant {
            right: -100px;
            opacity: 0.5;
          }
        }

        /* Mobile */
        @media (max-width: 760px) {
          .footer-newsletter {
            min-height: auto;
            padding: 55px 22px 115px;
          }

          .newsletter-inner {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 28px;
          }

          .newsletter-copy {
            padding-left: 75px;
          }

          .newsletter-copy h2 {
            font-size: clamp(36px, 8vw, 48px);
            letter-spacing: -1.5px;
          }

          .newsletter-copy p {
            margin-top: 9px;
            font-size: 16px;
          }

          .newsletter-plant {
            top: -12px;
            left: -25px;
            width: 100px;
            height: 145px;
          }

          .newsletter-input-wrap {
            min-height: 66px;
            padding: 4px;
          }

          .newsletter-mail-icon {
            flex-basis: 44px;
          }

          .newsletter-mail-icon svg {
            width: 25px;
            height: 25px;
          }

          .newsletter-input-wrap input {
            height: 54px;
            padding: 0 5px;
            font-size: 14px;
          }

          .newsletter-submit {
            min-width: 112px;
            height: 54px;
            gap: 7px;
            padding: 0 12px;
            font-size: 15px;
          }

          .newsletter-submit svg {
            width: 18px;
            height: 18px;
          }

          .newsletter-wave {
            height: 100px;
          }

          .footer-main-inner {
            padding: 25px 25px 0;
          }

          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 42px 28px;
            padding-bottom: 35px;
          }

          .footer-brand-column {
            grid-column: 1 / -1;
          }

          .footer-brand-mark {
            width: 110px;
            height: 85px;
          }

          .footer-brand-name {
            font-size: 29px;
          }

          .footer-role {
            font-size: 15px;
          }

          .footer-description {
            max-width: 350px;
            margin-top: 18px;
            font-size: 17px;
          }

          .footer-small-line {
            margin: 16px 0;
          }

          .footer-socials {
            gap: 15px;
          }

          .footer-column {
            padding-top: 0;
          }

          .footer-column h3 {
            margin-bottom: 19px;
            font-size: 23px;
            white-space: normal;
          }

          .footer-column ul {
            gap: 12px;
          }

          .footer-column li,
          .footer-column li a,
          .footer-contact-item {
            font-size: 15px;
          }

          .footer-contact {
            grid-column: 1 / -1;
          }

          .footer-contact-list {
            gap: 15px;
          }

          .footer-main-plant {
            top: auto;
            right: -95px;
            bottom: 85px;
            width: 160px;
            opacity: 0.3;
          }

          .footer-bottom {
            min-height: 95px;
            justify-content: flex-start;
            padding-right: 65px;
            gap: 0;
          }

          .footer-bottom-line {
            display: none;
          }

          .footer-bottom p {
            font-size: 14px;
            text-align: left;
          }

          .back-to-top {
            right: 0;
            width: 48px;
            height: 48px;
          }

          .back-to-top svg {
            width: 24px;
            height: 24px;
          }
        }

        @media (max-width: 390px) {
          .newsletter-copy {
            padding-left: 58px;
          }

          .newsletter-copy h2 {
            font-size: 34px;
          }

          .newsletter-input-wrap {
            flex-wrap: wrap;
            border-radius: 24px;
            padding: 8px;
          }

          .newsletter-mail-icon {
            flex-basis: 38px;
          }

          .newsletter-input-wrap input {
            width: calc(100% - 38px);
            flex: 1 1 calc(100% - 38px);
          }

          .newsletter-submit {
            width: 100%;
            min-width: 0;
            height: 48px;
            margin-top: 5px;
            border-radius: 16px;
          }

          .footer-grid {
            gap: 35px 18px;
          }

          .footer-column h3 {
            font-size: 21px;
          }

          .footer-column li,
          .footer-column li a {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-footer *,
          .portfolio-footer *::before,
          .portfolio-footer *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </footer>
  );
}
