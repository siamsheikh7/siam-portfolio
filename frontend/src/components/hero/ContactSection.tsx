
"use client";

import { FormEvent } from "react";
import {
  Send,
  Mail,
  MapPin,
  UserRound,
  Tag,
  Pencil,
  MessageSquare,
} from "lucide-react";

const EMAIL = "siamsheikh2m02@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.98V9h2.95v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.94v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.24V9h2.82v1.29h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.52 1.95 3.52 4.49v5.19h.05Z" />
    </svg>
  );
}

function EnvelopeIllustration() {
  return (
    <div className="envelope-scene" aria-hidden="true">
      <div className="envelope-orbit envelope-orbit-one" />
      <div className="envelope-orbit envelope-orbit-two" />

      <div className="envelope-platform">
        <div className="platform-top" />
        <div className="platform-side" />
        <div className="platform-shine" />
      </div>

      <div className="envelope-object">
        <div className="envelope-paper">
          <Mail size={36} />
          <span>Let's connect</span>
        </div>

        <div className="envelope-back" />
        <div className="envelope-flap-left" />
        <div className="envelope-flap-right" />
        <div className="envelope-flap-bottom" />
        <div className="envelope-flap-top" />
      </div>

      <div className="envelope-at">@</div>
      <div className="envelope-orb orb-one" />
      <div className="envelope-orb orb-two" />
      <div className="envelope-orb orb-three" />
    </div>
  );
}

export default function ContactSection() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "Portfolio Contact");
    const message = String(data.get("message") || "");

    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="contact-section">
      {/* Background decorations */}
      <div className="contact-decoration decoration-top-left" />
      <div className="contact-decoration decoration-top-right" />
      <div className="contact-decoration decoration-bottom-left" />
      <div className="contact-decoration decoration-bottom-right" />

      <div className="contact-ring ring-left" />
      <div className="contact-ring ring-right" />

      <div className="contact-dot-pattern" />

      {/* Contact content */}
      <div className="contact-container">
        {/* LEFT CONTENT */}
        <div className="contact-left">
          <div className="contact-eyebrow">
            <Send size={18} fill="currentColor" />
            <span>GET IN TOUCH</span>
          </div>

          <h1 className="contact-title">
            Let&apos;s Create
            <br />
            Something Great
            <br />
            <span>Together.</span>
          </h1>

          <p className="contact-description">
            Have a project in mind or just want to say hello?
            <br />
            I&apos;d love to hear from you. Let&apos;s turn your ideas
            <br />
            into reality.
          </p>

          <div className="contact-short-line" />

          {/* Contact information */}
          <div className="contact-information">
            <a href={`mailto:${EMAIL}`} className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={24} />
              </div>
              <div>
                <h3>Email</h3>
                <p>{EMAIL}</p>
              </div>
            </a>

            <div className="contact-info-item">
              <div className="contact-info-icon location-icon">
                <MapPin size={25} fill="currentColor" />
              </div>
              <div>
                <h3>Location</h3>
                <p>Dhaka, Bangladesh</p>
              </div>
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon linkedin-icon">
                <LinkedInIcon />
              </div>
              <div>
                <h3>LinkedIn</h3>
                <p>/siam-sheikh</p>
              </div>
            </a>
          </div>

          {/* 3D envelope next to contact details */}
          <EnvelopeIllustration />
        </div>

        {/* RIGHT FORM */}
        <div className="contact-right">
          <div className="contact-form-card">
            <div className="form-heading">
              <div className="form-heading-icon">
                <MessageSquare size={29} fill="currentColor" />
              </div>

              <div className="form-heading-content">
                <h2>Send a Message</h2>
                <p>
                  Fill out the form below and I&apos;ll get back to you
                  as soon as possible.
                </p>
              </div>
            </div>

            <div className="form-heading-line" />

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-input-row">
                <label className="form-field">
                  <UserRound size={23} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="form-field">
                  <Mail size={24} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label className="form-field">
                <Tag size={23} />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                />
              </label>

              <label className="form-field message-field">
                <Pencil size={24} />
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  required
                />
              </label>

              <button type="submit" className="contact-submit">
                <span>Send Message</span>
                <Send size={23} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          min-height: 825px;
          overflow: hidden;
          background: #f5f5f5;
          color: #351525;
        }

        /* Decorative background */

        .contact-decoration {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          background: linear-gradient(135deg, #a52d50, #d77a96);
        }

        .decoration-top-left {
          width: 220px;
          height: 220px;
          top: -135px;
          left: -110px;
          opacity: 0.95;
          filter: blur(1px);
        }

        .decoration-top-right {
          width: 150px;
          height: 150px;
          top: 65px;
          right: 8%;
          opacity: 0.95;
          box-shadow: 0 12px 35px rgba(165, 45, 80, 0.2);
        }

        .decoration-bottom-left {
          width: 210px;
          height: 210px;
          bottom: -90px;
          left: -105px;
          opacity: 0.95;
        }

        .decoration-bottom-right {
          width: 250px;
          height: 100px;
          right: -60px;
          bottom: -20px;
          border-radius: 100% 0 0 0;
          opacity: 0.95;
        }

        .contact-ring {
          position: absolute;
          z-index: -1;
          width: 360px;
          height: 360px;
          border: 1px solid rgba(165, 45, 80, 0.24);
          border-radius: 50%;
          pointer-events: none;
        }

        .ring-left {
          top: -130px;
          left: -190px;
        }

        .ring-right {
          top: -100px;
          right: -210px;
        }

        .contact-dot-pattern {
          position: absolute;
          top: 37px;
          right: 40px;
          width: 65px;
          height: 65px;
          opacity: 0.55;
          background-image: radial-gradient(#c66d89 2px, transparent 2px);
          background-size: 14px 14px;
        }

        /* Main two-column layout */

        .contact-container {
          position: relative;
          display: grid;
          width: min(1220px, calc(100% - 80px));
          min-height: 825px;
          grid-template-columns: 1fr 1.15fr;
          align-items: center;
          gap: 55px;
          margin: 0 auto;
          padding: 75px 0;
        }

        /* Left side */

        .contact-left {
          position: relative;
          min-width: 0;
          align-self: center;
          padding-top: 5px;
        }

        .contact-eyebrow {
          display: inline-flex;
          height: 43px;
          align-items: center;
          gap: 13px;
          border: 1px solid #b94d6e;
          border-radius: 50px;
          background: rgba(255, 229, 237, 0.75);
          padding: 0 18px;
          color: #a52d50;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        .contact-title {
          margin-top: 18px;
          color: #280e1d;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(58px, 5.2vw, 79px);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.065em;
        }

        .contact-title span {
          color: #a52d50;
        }

        .contact-description {
          margin-top: 20px;
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 20px;
          line-height: 1.45;
        }

        .contact-short-line {
          width: 86px;
          height: 2px;
          margin-top: 25px;
          background: #d77a96;
        }

        /* Contact information */

        .contact-information {
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 36px;
        }

        .contact-info-item {
          display: flex;
          width: fit-content;
          min-width: 0;
          align-items: center;
          gap: 17px;
          color: inherit;
          text-decoration: none;
          transition: transform 250ms ease;
        }

        .contact-info-item:hover {
          transform: translateX(5px);
        }

        .contact-info-icon {
          display: flex;
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: linear-gradient(135deg, #d77a96, #bd4169);
          color: #fff;
        }

        .location-icon {
          background: #e6bac8;
          color: #9e214a;
        }

        .linkedin-icon {
          background: #e6bac8;
          color: #9e214a;
        }

        .linkedin-icon :global(svg) {
          width: 27px;
          height: 27px;
        }

        .contact-info-item h3 {
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          font-weight: 700;
        }

        .contact-info-item p {
          margin-top: 2px;
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 15px;
        }

        /* 3D Envelope illustration */

        .envelope-scene {
          position: absolute;
          z-index: 2;
          right: -48px;
          bottom: -13px;
          width: 330px;
          height: 295px;
          pointer-events: none;
        }

        .envelope-platform {
          position: absolute;
          bottom: 7px;
          left: 50%;
          width: 250px;
          height: 75px;
          transform: translateX(-50%);
        }

        .platform-top {
          position: absolute;
          z-index: 2;
          top: 0;
          width: 100%;
          height: 44px;
          border: 1px solid #e5a8bc;
          border-radius: 50%;
          background: linear-gradient(120deg, #f9e0e8, #d27b96);
          box-shadow: 0 9px 18px rgba(70, 13, 39, 0.16);
        }

        .platform-side {
          position: absolute;
          top: 23px;
          width: 100%;
          height: 49px;
          border-radius: 0 0 48% 48%;
          background: linear-gradient(100deg, #74152f, #c9577b 55%, #72142e);
          box-shadow: 0 13px 20px rgba(53, 21, 37, 0.2);
        }

        .platform-shine {
          position: absolute;
          z-index: 3;
          top: 29px;
          left: 12%;
          width: 76%;
          height: 1px;
          background: rgba(255, 255, 255, 0.7);
        }

        .envelope-object {
          position: absolute;
          z-index: 4;
          top: 28px;
          left: 50%;
          width: 195px;
          height: 151px;
          transform: translateX(-50%) rotate(-8deg);
          animation: envelopeFloat 5s ease-in-out infinite;
          filter: drop-shadow(0 13px 12px rgba(53, 21, 37, 0.2));
        }

        .envelope-back {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 11px;
          background: linear-gradient(135deg, #fff1f5, #dcb5c4);
        }

        .envelope-paper {
          position: absolute;
          z-index: 1;
          top: -27px;
          left: 24px;
          display: flex;
          width: 145px;
          height: 112px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 9px;
          background: linear-gradient(140deg, #fff, #faeaf0);
          color: #a52d50;
          font-family: Georgia, serif;
          font-size: 12px;
        }

        .envelope-flap-left,
        .envelope-flap-right,
        .envelope-flap-bottom,
        .envelope-flap-top {
          position: absolute;
          inset: 0;
          border-radius: 10px;
        }

        .envelope-flap-left {
          clip-path: polygon(0 0, 54% 52%, 0 100%);
          background: linear-gradient(135deg, #fceaf0, #d8aaba);
        }

        .envelope-flap-right {
          clip-path: polygon(100% 0, 46% 52%, 100% 100%);
          background: linear-gradient(225deg, #fff0f4, #bd8296);
        }

        .envelope-flap-bottom {
          clip-path: polygon(0 100%, 50% 43%, 100% 100%);
          background: linear-gradient(145deg, #f9e5ec, #d6a7b7);
        }

        .envelope-flap-top {
          clip-path: polygon(0 0, 100% 0, 50% 66%);
          background: linear-gradient(135deg, #c64b70, #74142f 85%);
          filter: drop-shadow(0 4px 3px rgba(62, 8, 29, 0.22));
        }

        .envelope-at {
          position: absolute;
          z-index: 6;
          right: 12px;
          bottom: 76px;
          display: flex;
          width: 78px;
          height: 78px;
          align-items: center;
          justify-content: center;
          border: 6px solid #f3d6e0;
          border-radius: 50%;
          background: linear-gradient(140deg, #c7436c, #70132f);
          color: white;
          font-family: Georgia, serif;
          font-size: 47px;
          font-weight: 700;
          box-shadow: 0 8px 15px rgba(53, 21, 37, 0.25);
          animation: symbolFloat 4s ease-in-out infinite;
        }

        .envelope-orbit {
          position: absolute;
          top: 48%;
          left: 50%;
          width: 95%;
          height: 115px;
          border: 2px solid rgba(165, 45, 80, 0.35);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(-17deg);
        }

        .envelope-orbit-two {
          width: 80%;
          height: 90px;
          transform: translate(-50%, -50%) rotate(18deg);
          opacity: 0.7;
        }

        .envelope-orb {
          position: absolute;
          z-index: 7;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 25%, #f8b1c7, #a52d50 75%);
          box-shadow: 0 3px 8px rgba(53, 21, 37, 0.22);
        }

        .orb-one {
          bottom: 74px;
          left: 13px;
        }

        .orb-two {
          top: 54px;
          right: 10px;
          width: 16px;
          height: 16px;
        }

        .orb-three {
          top: 20px;
          right: 100px;
          width: 13px;
          height: 13px;
        }

        /* Right side form */

        .contact-right {
          position: relative;
          z-index: 4;
          width: 100%;
        }

        .contact-form-card {
          position: relative;
          overflow: hidden;
          width: 100%;
          border: 1px solid rgba(255, 255, 255, 0.85);
          border-radius: 30px;
          background: rgba(255, 249, 251, 0.72);
          padding: 40px 43px 34px;
          box-shadow:
            0 22px 55px rgba(74, 16, 40, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(18px);
        }

        .contact-form-card::before {
          position: absolute;
          top: -115px;
          right: -65px;
          width: 190px;
          height: 190px;
          border-radius: 50%;
          background: rgba(215, 122, 150, 0.09);
          content: "";
          pointer-events: none;
        }

        .form-heading {
          position: relative;
          display: flex;
          align-items: center;
          gap: 21px;
        }

        .form-heading-icon {
          display: flex;
          width: 73px;
          height: 73px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #e4b5c4;
          color: #922349;
        }

        .form-heading-content h2 {
          color: #2e1020;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(29px, 2.5vw, 39px);
          font-weight: 700;
          letter-spacing: -0.045em;
        }

        .form-heading-content p {
          margin-top: 4px;
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          line-height: 1.45;
        }

        .form-heading-line {
          width: 106px;
          height: 2px;
          margin: 29px 0;
          background: #a52d50;
        }

        .contact-form {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .form-field {
          display: flex;
          min-width: 0;
          min-height: 62px;
          align-items: center;
          gap: 16px;
          border: 1px solid #f0dce3;
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.5);
          padding: 0 20px;
          color: #351525;
          box-shadow: 0 5px 12px rgba(53, 21, 37, 0.035);
          transition: border-color 250ms ease, box-shadow 250ms ease,
            background 250ms ease;
        }

        .form-field:focus-within {
          border-color: #bd5878;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(165, 45, 80, 0.08);
        }

        .form-field input,
        .form-field textarea {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
        }

        .form-field input::placeholder,
        .form-field textarea::placeholder {
          color: #906b7c;
          opacity: 1;
        }

        .message-field {
          min-height: 158px;
          align-items: flex-start;
          padding-top: 21px;
        }

        .message-field textarea {
          min-height: 120px;
          resize: vertical;
        }

        .contact-submit {
          display: flex;
          min-height: 69px;
          align-items: center;
          justify-content: center;
          gap: 17px;
          border: 0;
          border-radius: 19px;
          background: linear-gradient(110deg, #b32b55, #781536 62%, #4c1029);
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 20px;
          font-weight: 700;
          box-shadow: 0 12px 23px rgba(113, 22, 56, 0.2);
          cursor: pointer;
          transition: transform 250ms ease, box-shadow 250ms ease;
        }

        .contact-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 17px 28px rgba(113, 22, 56, 0.28);
        }

        /* Motion */

        @keyframes envelopeFloat {
          0%, 100% {
            transform: translateX(-50%) translateY(0) rotate(-8deg);
          }
          50% {
            transform: translateX(-50%) translateY(-10px) rotate(-5deg);
          }
        }

        @keyframes symbolFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        /* Laptop and tablet */

        @media (max-width: 1150px) {
          .contact-container {
            width: calc(100% - 60px);
            grid-template-columns: 0.95fr 1.05fr;
            gap: 30px;
          }

          .contact-title {
            font-size: clamp(53px, 5.4vw, 68px);
          }

          .contact-description {
            font-size: 17px;
          }

          .envelope-scene {
            right: -60px;
            transform: scale(0.84);
            transform-origin: bottom right;
          }

          .contact-form-card {
            padding: 32px 27px;
          }

          .form-input-row {
            gap: 10px;
          }

          .form-field {
            padding: 0 13px;
            gap: 10px;
          }
        }

        /* Mobile */

        @media (max-width: 760px) {
          .contact-section {
            min-height: auto;
          }

          .contact-container {
            width: calc(100% - 38px);
            min-height: auto;
            grid-template-columns: 1fr;
            gap: 42px;
            padding: 65px 0 75px;
          }

          .contact-title {
            font-size: clamp(48px, 10vw, 68px);
          }

          .contact-description {
            font-size: 16px;
          }

          .contact-description br {
            display: none;
          }

          .contact-information {
            gap: 15px;
          }

          .envelope-scene {
            position: relative;
            right: auto;
            bottom: auto;
            width: min(100%, 330px);
            margin: 15px auto 0;
            transform: none;
          }

          .contact-form-card {
            padding: 29px 22px;
            border-radius: 24px;
          }

          .form-heading {
            gap: 15px;
          }

          .form-heading-icon {
            width: 60px;
            height: 60px;
          }

          .form-heading-content h2 {
            font-size: 28px;
          }

          .form-heading-content p {
            font-size: 14px;
          }

          .form-input-row {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 420px) {
          .contact-container {
            width: calc(100% - 30px);
          }

          .contact-title {
            font-size: 47px;
          }

          .contact-form-card {
            padding: 25px 16px;
          }

          .form-heading-content h2 {
            font-size: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-section *,
          .contact-section *::before,
          .contact-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
