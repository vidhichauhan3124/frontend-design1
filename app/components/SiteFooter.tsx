"use client";

import { useState } from "react";
import { RevealOnScroll } from "./RevealOnScroll";

const EXPLORE_LINKS = [
  { num: "01", label: "Home", href: "#top" },
  { num: "02", label: "Portfolio", href: "#featured-missions" },
  { num: "03", label: "Services", href: "#mission-archive" },
  { num: "04", label: "Blog", href: "#stories" },
  { num: "05", label: "Career", href: "#collaborate" },
];

export function SiteFooter() {
  const [googleAdded, setGoogleAdded] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 w-full bg-[#060504]/95 pt-14 pb-10">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Google Top Stories Banner */}
        <RevealOnScroll>
          <div
            id="stories"
            className="relative overflow-hidden rounded-xl border border-[#d4a853]/20 bg-gradient-to-r from-[#110e0a] via-[#15110b] to-[#1a140c] px-6 py-7 sm:px-10 sm:py-8"
          >
            {/* Subtle Orbital Arc Rings on Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 160"
              className="pointer-events-none absolute top-0 right-16 hidden h-full w-64 opacity-40 md:block"
              fill="none"
            >
              <circle
                cx="140"
                cy="80"
                r="52"
                stroke="rgba(232,184,86,0.22)"
                strokeWidth="0.9"
              />
              <circle
                cx="140"
                cy="80"
                r="88"
                stroke="rgba(232,184,86,0.14)"
                strokeWidth="0.9"
              />
              <circle cx="96" cy="48" r="2.8" fill="#f3cf7a" />
            </svg>

            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[#c9a35e]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e8b856]" />
                  <span>STAY IN ORBIT</span>
                </div>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Get our stories first on Google
                </h3>
                <p className="mt-1.5 text-xs font-light text-white/50 sm:text-[13px]">
                  Add Contenaissance as a preferred source to see our latest
                  stories in Google Top Stories.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setGoogleAdded((prev) => !prev)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-3 self-start rounded-full bg-white px-5 py-3 text-xs font-medium text-[#111216] shadow-[0_0_28px_rgba(255,255,255,0.16)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_34px_rgba(255,255,255,0.28)] focus:outline-none md:self-auto"
              >
                {/* Google G Mark */}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.05 21.2 7.21 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.03 14.04A7.2 7.2 0 0 1 4.65 12c0-.71.13-1.4.38-2.04V6.82H1.03A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.03 5.18l4-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.8 1.03 6.82l4 3.14C6.01 6.94 8.76 4.75 12 4.75Z"
                  />
                </svg>
                <span>
                  {googleAdded
                    ? "Added as preferred source ✓"
                    : "Add as a preferred source on Google"}
                </span>
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Main Footer Columns */}
        <div
          id="about"
          className="mt-16 grid gap-10 border-b border-white/10 pb-14 md:grid-cols-12"
        >
          {/* Brand Column */}
          <div className="md:col-span-5">
            <img
              src="/images/contenaissance-logo.png"
              alt="Contenaissance — Ritz GenAI Storytelling Studios"
              className="h-11 w-auto object-contain sm:h-12"
            />

            <div className="mt-6 text-lg leading-snug tracking-tight">
              <p className="font-medium text-white">Human stories.</p>
              <p className="font-normal text-[#e8b856]">
                Uncharted possibilities.
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#c9a35e]/90">
              EXPLORE
            </p>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-3 text-xs text-white/60 transition-colors duration-200 hover:text-white"
                  >
                    <span className="font-mono text-[9px] text-white/25 transition-colors group-hover:text-[#e8b856]">
                      {link.num}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach */}
          <div id="contact" className="md:col-span-3">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#c9a35e]/90">
              REACH
            </p>
            <div className="mt-5 space-y-5">
              <div>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">
                  EMAIL
                </p>
                <a
                  href="mailto:info@ritzmediaworld.com"
                  className="mt-1 block text-xs text-white/75 transition-colors hover:text-[#f3cf7a]"
                >
                  info@ritzmediaworld.com
                </a>
              </div>
              <div>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">
                  CALL
                </p>
                <a
                  href="tel:+919220516777"
                  className="mt-1 block text-xs text-white/75 transition-colors hover:text-[#f3cf7a]"
                >
                  +91-9220516777
                </a>
              </div>
            </div>
          </div>

          {/* Follow Us */}
          <div className="md:col-span-2">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#c9a35e]/90">
              FOLLOW US
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {[
                { label: "Facebook", icon: "f" },
                { label: "Instagram", icon: "ig" },
                { label: "LinkedIn", icon: "in" },
                { label: "X", icon: "X" },
                { label: "YouTube", icon: "▶" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#top"
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] font-mono text-[10px] text-white/60 transition-all duration-300 hover:border-[#e8b856]/60 hover:bg-[#e8b856]/10 hover:text-[#f7d98e]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
            © 2026 CONTENAISSANCE · ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-4 text-[11px] text-white/40">
            <a href="#top" className="transition-colors hover:text-white/75">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#top" className="transition-colors hover:text-white/75">
              Cookies Policy
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer rounded-full border border-[#d4a853]/35 bg-[#0d0c09]/80 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#e8b856] transition-all duration-300 hover:border-[#f3cf7a] hover:text-white focus:outline-none"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
