
"use client";

import type { FormEvent } from "react";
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
const LINKEDIN_URL = "https://www.linkedin.com/"; // নিজের LinkedIn profile URL বসাবে

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.98V9h2.95v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.94v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.24V9h2.82v1.29h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.52 1.95 3.52 4.49v5.19h.05Z" />
    </svg>
  );
}

/* =========================
   3D ENVELOPE ILLUSTRATION
========================= */

function EnvelopeIllustration() {
  return (
    <div className="envelope-scene" aria-hidden="true">
      <div className="envelope-glow" />

      <div className="envelope-orbit envelope-orbit-one" />
      <div className="envelope-orbit envelope-orbit-two" />

      <div className="envelope-platform">
        <div className="platform-side" />
        <div className="platform-top" />
        <div className="platform-shine" />
      </div>

      <div className="envelope-object">
        <div className="envelope-paper">
          <Mail size={35} strokeWidth={1.6} />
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

/* =========================
   CONTACT SECTION
========================= */

export default function ContactSection() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(
      data.get("subject") || "Portfolio Contact"
    );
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

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">

          <div className="contact-eyebrow">
            <Send size={17} />
            <span>GET IN TOUCH</span>
          </div>

          <h1 className="contact-title">
            Let's Create
            <br />
            Something Great
            <br />
            <span>Together.</span>
          </h1>

          <p className="contact-description">
            Have a project in mind or just want to say hello?
            <br />
            I'd love to hear from you. Let's turn your ideas
            <br />
            into reality.
          </p>

          <div className="contact-short-line" />

          {/* CONTACT DETAILS + ENVELOPE */}
          <div className="contact-details-layout">

            {/* Contact Information */}
            <div className="contact-information">

              <a
                href={`mailto:${EMAIL}`}
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <Mail size={23} />
                </div>

                <div className="contact-info-content">
                  <h3>Email</h3>
                  <p>{EMAIL}</p>
                </div>
              </a>

              <div className="contact-info-item">
                <div className="contact-info-icon location-icon">
                  <MapPin size={24} />
                </div>

                <div className="contact-info-content">
                  <h3>Location</h3>
                  <p>Dhaka, Bangladesh</p>
                </div>
              </div>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <div className="contact-info-icon linkedin-icon">
                  <LinkedInIcon />
                </div>

                <div className="contact-info-content">
                  <h3>LinkedIn</h3>
                  <p>/siam-sheikh</p>
                </div>
              </a>

            </div>

            {/* 3D Envelope - Right Side */}
            <div className="contact-envelope-wrapper">
              <EnvelopeIllustration />
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="contact-right">

          <div className="contact-form-card">

            <div className="form-heading">

              <div className="form-heading-icon">
                <MessageSquare size={27} />
              </div>

              <div className="form-heading-content">
                <h2>Send a Message</h2>
                <p>
                  Fill out the form below and I'll get back to you
                  as soon as possible.
                </p>
              </div>

            </div>

            <div className="form-heading-line" />

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="form-input-row">

                <label className="form-field">
                  <UserRound size={21} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="form-field">
                  <Mail size={21} />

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
                <Tag size={21} />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                />
              </label>

              <label className="form-field message-field">
                <Pencil size={21} />

                <textarea
                  name="message"
                  placeholder="Your Message *"
                  required
                />
              </label>

              <button
                type="submit"
                className="contact-submit"
              >
                <span>Send Message</span>
                <Send size={20} />
              </button>

            </form>
          </div>
        </div>
      </div>

      {/* GLOBAL STYLES */}
      <style jsx global>{`

        /* =========================
           MAIN SECTION
        ========================= */

        .contact-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          min-height: 825px;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 12% 45%,
              rgba(215, 122, 150, 0.13),
              transparent 29%
            ),
            radial-gradient(
              circle at 88% 75%,
              rgba(165, 45, 80, 0.09),
              transparent 30%
            ),
            #f5f5f5;
          color: #351525;
        }

        /* =========================
           BACKGROUND DECORATIONS
        ========================= */

        .contact-decoration {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            #a52d50,
            #d77a96
          );
        }

        .decoration-top-left {
          width: 210px;
          height: 210px;
          top: -135px;
          left: -105px;
          opacity: 0.8;
        }

        .decoration-top-right {
          width: 115px;
          height: 115px;
          top: 65px;
          right: 8%;
          opacity: 0.12;
        }

        .decoration-bottom-left {
          width: 180px;
          height: 180px;
          bottom: -110px;
          left: -95px;
          opacity: 0.65;
        }

        .decoration-bottom-right {
          width: 220px;
          height: 100px;
          right: -75px;
          bottom: -25px;
          border-radius: 100% 0 0 0;
          opacity: 0.7;
        }

        .contact-ring {
          position: absolute;
          z-index: -1;
          width: 350px;
          height: 350px;
          border: 1px solid rgba(165, 45, 80, 0.18);
          border-radius: 50%;
          pointer-events: none;
        }

        .ring-left {
          top: -150px;
          left: -190px;
        }

        .ring-right {
          top: -100px;
          right: -220px;
        }

        .contact-dot-pattern {
          position: absolute;
          z-index: -1;
          top: 35px;
          right: 40px;
          width: 65px;
          height: 65px;
          opacity: 0.4;
          background-image: radial-gradient(
            #c66d89 1.6px,
            transparent 1.6px
          );
          background-size: 13px 13px;
        }

        /* =========================
           MAIN LAYOUT
        ========================= */

        .contact-container {
          position: relative;
          z-index: 1;
          display: grid;
          width: min(1220px, calc(100% - 80px));
          min-height: 825px;
          grid-template-columns: 1fr 1.12fr;
          align-items: center;
          gap: 55px;
          margin: 0 auto;
          padding: 75px 0;
        }

        /* =========================
           LEFT CONTENT
        ========================= */

        .contact-left {
          position: relative;
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          padding: 5px 0 0;
        }

        .contact-eyebrow {
          display: inline-flex;
          height: 41px;
          align-items: center;
          gap: 12px;
          border: 1px solid #d9a0b2;
          border-radius: 50px;
          background: rgba(255, 229, 237, 0.8);
          padding: 0 17px;
          color: #a52d50;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.06em;
        }

        .contact-title {
          margin-top: 20px;
          color: #280e1d;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(49px, 4.6vw, 68px);
          font-weight: 700;
          line-height: 1.04;
          letter-spacing: -0.06em;
        }

        .contact-title span {
          color: #a52d50;
        }

        .contact-description {
          margin-top: 20px;
          color: #634657;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          line-height: 1.55;
        }

        .contact-short-line {
          width: 75px;
          height: 2px;
          margin-top: 23px;
          background: #c65d7e;
        }

        /* =========================
           CONTACT DETAILS LAYOUT
        ========================= */

        .contact-details-layout {
          display: grid;
          width: 100%;
          grid-template-columns: minmax(0, 1fr) 230px;
          align-items: center;
          gap: 0;
          margin-top: 28px;
        }

        .contact-information {
          position: relative;
          z-index: 2;
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
          margin-top: 0;
        }

        .contact-info-item {
          display: flex;
          width: 100%;
          min-width: 0;
          align-items: center;
          gap: 12px;
          color: inherit;
          text-decoration: none;
          transition: transform 250ms ease;
        }

        .contact-info-item:hover {
          transform: translateX(5px);
        }

        .contact-info-icon {
          display: flex;
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: linear-gradient(
            135deg,
            #d77a96,
            #a52d50
          );
          color: white;
        }

        .location-icon,
        .linkedin-icon {
          background: #f0dce3;
          color: #9e214a;
        }

        .linkedin-icon svg {
          width: 25px;
          height: 25px;
        }

        .contact-info-content {
          min-width: 0;
        }

        .contact-info-content h3 {
          color: #351525;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          font-weight: 700;
        }

        .contact-info-content p {
          margin-top: 3px;
          color: #76596a;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        /* =========================
           3D ENVELOPE POSITION
        ========================= */

        .contact-envelope-wrapper {
          position: relative;
          display: flex;
          width: 100%;
          min-width: 0;
          align-items: center;
          justify-content: center;
          overflow: visible;
        }

        .envelope-scene {
          position: relative;
          display: block;
          width: 330px;
          height: 255px;
          flex-shrink: 0;
          margin: 0;
          pointer-events: none;
          visibility: visible;
          opacity: 1;
          isolation: isolate;
          transform: scale(0.78);
          transform-origin: center center;
        }

        /* Envelope Glow */

        .envelope-glow {
          position: absolute;
          top: 42px;
          left: 50%;
          width: 230px;
          height: 170px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: rgba(215, 122, 150, 0.22);
          filter: blur(28px);
        }

        /* Platform */

        .envelope-platform {
          position: absolute;
          bottom: 7px;
          left: 50%;
          width: 245px;
          height: 70px;
          transform: translateX(-50%);
        }

        .platform-top {
          position: absolute;
          z-index: 2;
          top: 0;
          width: 100%;
          height: 42px;
          border: 1px solid #e5a8bc;
          border-radius: 50%;
          background: linear-gradient(
            120deg,
            #f9e0e8,
            #d27b96
          );
          box-shadow: 0 9px 18px rgba(70, 13, 39, 0.16);
        }

        .platform-side {
          position: absolute;
          top: 22px;
          width: 100%;
          height: 45px;
          border-radius: 0 0 48% 48%;
          background: linear-gradient(
            100deg,
            #74152f,
            #c9577b 55%,
            #72142e
          );
          box-shadow: 0 13px 20px rgba(53, 21, 37, 0.2);
        }

        .platform-shine {
          position: absolute;
          z-index: 3;
          top: 28px;
          left: 12%;
          width: 76%;
          height: 1px;
          background: rgba(255, 255, 255, 0.7);
        }

        /* Envelope Object */

        .envelope-object {
          position: absolute;
          z-index: 4;
          top: 24px;
          left: 50%;
          width: 190px;
          height: 145px;
          transform: translateX(-50%) rotate(-8deg);
          animation: envelopeFloat 5s ease-in-out infinite;
          filter: drop-shadow(
            0 13px 12px rgba(53, 21, 37, 0.2)
          );
        }

        .envelope-back {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #fff1f5,
            #dcb5c4
          );
        }

        /* Envelope Paper */

        .envelope-paper {
          position: absolute;
          z-index: 1;
          top: -26px;
          left: 23px;
          display: flex;
          width: 144px;
          height: 108px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border-radius: 9px;
          background: linear-gradient(
            140deg,
            #fff,
            #faeaf0
          );
          color: #a52d50;
          font-family: Georgia, serif;
          font-size: 12px;
        }

        /* Envelope Flaps */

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
          background: linear-gradient(
            135deg,
            #fceaf0,
            #d8aaba
          );
        }

        .envelope-flap-right {
          clip-path: polygon(100% 0, 46% 52%, 100% 100%);
          background: linear-gradient(
            225deg,
            #fff0f4,
            #bd8296
          );
        }

        .envelope-flap-bottom {
          clip-path: polygon(0 100%, 50% 43%, 100% 100%);
          background: linear-gradient(
            145deg,
            #f9e5ec,
            #d6a7b7
          );
        }

        .envelope-flap-top {
          clip-path: polygon(0 0, 100% 0, 50% 66%);
          background: linear-gradient(
            135deg,
            #c64b70,
            #74142f 85%
          );
          filter: drop-shadow(
            0 4px 3px rgba(62, 8, 29, 0.22)
          );
        }

        /* At Symbol */

        .envelope-at {
          position: absolute;
          z-index: 6;
          right: 17px;
          bottom: 66px;
          display: flex;
          width: 70px;
          height: 70px;
          align-items: center;
          justify-content: center;
          border: 5px solid #f3d6e0;
          border-radius: 50%;
          background: linear-gradient(
            140deg,
            #c7436c,
            #70132f
          );
          color: white;
          font-family: Georgia, serif;
          font-size: 42px;
          font-weight: 700;
          box-shadow: 0 8px 15px rgba(53, 21, 37, 0.25);
          animation: symbolFloat 4s ease-in-out infinite;
        }

        /* Orbit */

        .envelope-orbit {
          position: absolute;
          top: 47%;
          left: 50%;
          width: 95%;
          height: 105px;
          border: 2px solid rgba(165, 45, 80, 0.25);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(-17deg);
        }

        .envelope-orbit-two {
          width: 80%;
          height: 85px;
          transform: translate(-50%, -50%) rotate(18deg);
          opacity: 0.7;
        }

        /* Floating Orbs */

        .envelope-orb {
          position: absolute;
          z-index: 7;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 25%,
            #f8b1c7,
            #a52d50 75%
          );
          box-shadow: 0 3px 8px rgba(53, 21, 37, 0.22);
        }

        .orb-one {
          bottom: 65px;
          left: 13px;
        }

        .orb-two {
          top: 48px;
          right: 13px;
          width: 14px;
          height: 14px;
        }

        .orb-three {
          top: 17px;
          right: 95px;
          width: 12px;
          height: 12px;
        }

        /* =========================
           FORM CARD
        ========================= */

        .contact-right {
          position: relative;
          z-index: 2;
          width: 100%;
          min-width: 0;
        }

        .contact-form-card {
          position: relative;
          overflow: hidden;
          width: 100%;
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 27px;
          background: rgba(255, 249, 251, 0.82);
          padding: 37px 38px 33px;
          box-shadow:
            0 22px 55px rgba(74, 16, 40, 0.11),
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
          background: rgba(215, 122, 150, 0.1);
          content: "";
          pointer-events: none;
        }

        /* Form Heading */

        .form-heading {
          position: relative;
          display: flex;
          align-items: center;
          gap: 19px;
        }

        .form-heading-icon {
          display: flex;
          width: 67px;
          height: 67px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #f0dce3;
          color: #922349;
        }

        .form-heading-content h2 {
          color: #2e1020;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(27px, 2.3vw, 36px);
          font-weight: 700;
          letter-spacing: -0.045em;
        }

        .form-heading-content p {
          margin-top: 5px;
          color: #76596a;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14px;
          line-height: 1.5;
        }

        .form-heading-line {
          width: 90px;
          height: 2px;
          margin: 27px 0;
          background: #a52d50;
        }

        /* Form */

        .contact-form {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .form-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .form-field {
          display: flex;
          min-width: 0;
          min-height: 59px;
          align-items: center;
          gap: 13px;
          border: 1px solid #edd9e1;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.65);
          padding: 0 17px;
          color: #9e3b5d;
          box-shadow: 0 5px 12px rgba(53, 21, 37, 0.035);
          transition:
            border-color 250ms ease,
            box-shadow 250ms ease,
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
          font-size: 15px;
        }

        .form-field input::placeholder,
        .form-field textarea::placeholder {
          color: #906b7c;
          opacity: 1;
        }

        .message-field {
          min-height: 145px;
          align-items: flex-start;
          padding-top: 19px;
        }

        .message-field textarea {
          min-height: 112px;
          resize: vertical;
        }

        /* Submit Button */

        .contact-submit {
          display: flex;
          min-height: 62px;
          align-items: center;
          justify-content: center;
          gap: 15px;
          border: 0;
          border-radius: 16px;
          background: linear-gradient(
            110deg,
            #b32b55,
            #781536 62%,
            #4c1029
          );
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          font-weight: 700;
          box-shadow: 0 12px 23px rgba(113, 22, 56, 0.2);
          cursor: pointer;
          transition:
            transform 250ms ease,
            box-shadow 250ms ease;
        }

        .contact-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 17px 28px rgba(113, 22, 56, 0.28);
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes envelopeFloat {
          0%,
          100% {
            transform: translateX(-50%) translateY(0) rotate(-8deg);
          }

          50% {
            transform: translateX(-50%) translateY(-10px) rotate(-5deg);
          }
        }

        @keyframes symbolFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1150px) {

          .contact-container {
            width: calc(100% - 60px);
            grid-template-columns: 0.95fr 1.05fr;
            gap: 30px;
          }

          .contact-title {
            font-size: clamp(45px, 5vw, 60px);
          }

          .contact-description {
            font-size: 15px;
          }

          .contact-details-layout {
            grid-template-columns: minmax(0, 1fr) 195px;
          }

          .contact-information {
            gap: 15px;
          }

          .contact-info-item {
            gap: 10px;
          }

          .contact-info-icon {
            width: 42px;
            height: 42px;
          }

          .contact-info-content p {
            font-size: 12px;
          }

          .envelope-scene {
            transform: scale(0.68);
          }

          .contact-form-card {
            padding: 31px 25px;
          }

          .form-input-row {
            gap: 10px;
          }

          .form-field {
            padding: 0 12px;
            gap: 9px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 760px) {

          .contact-section {
            min-height: auto;
          }

          .contact-container {
            width: calc(100% - 38px);
            min-height: auto;
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 60px 0 70px;
          }

          .contact-title {
            font-size: clamp(43px, 9vw, 60px);
          }

          .contact-description {
            font-size: 15px;
          }

          .contact-description br {
            display: none;
          }

          /* Contact Details */

          .contact-details-layout {
            grid-template-columns: 1fr;
            gap: 5px;
            margin-top: 25px;
          }

          .contact-information {
            gap: 14px;
          }

          .contact-info-item {
            gap: 12px;
          }

          .contact-info-icon {
            width: 45px;
            height: 45px;
          }

          .contact-info-content p {
            font-size: 14px;
          }

          /* Envelope */

          .contact-envelope-wrapper {
            min-height: 240px;
            margin-top: 5px;
          }

          .envelope-scene {
            width: 330px;
            height: 245px;
            margin: 0 auto;
            transform: scale(0.9);
            transform-origin: center center;
          }

          /* Form */

          .contact-form-card {
            padding: 28px 22px;
            border-radius: 23px;
          }

          .form-heading {
            gap: 14px;
          }

          .form-heading-icon {
            width: 57px;
            height: 57px;
          }

          .form-heading-content h2 {
            font-size: 26px;
          }

          .form-heading-content p {
            font-size: 13px;
          }

          .form-input-row {
            grid-template-columns: 1fr;
          }
        }

        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 420px) {

          .contact-container {
            width: calc(100% - 30px);
          }

          .contact-title {
            font-size: 43px;
          }

          .contact-form-card {
            padding: 24px 16px;
          }

          .form-heading-content h2 {
            font-size: 23px;
          }

          .contact-details-layout {
            grid-template-columns: 1fr;
          }

          .envelope-scene {
            transform: scale(0.82);
            transform-origin: center center;
          }
        }

        /* =========================
           REDUCED MOTION
        ========================= */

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
