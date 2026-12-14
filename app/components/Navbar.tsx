"use client";

import { useState } from "react";

export const NAV_ITEMS = [
  "HOME",
  "ABOUT",
  "SERVICES",
  "PORTFOLIO",
  "BLOG",
  "CONTACT",
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];

interface NavbarProps {
  activeNav: NavItem;
  onSelectNav: (item: NavItem) => void;
  onOpenProjectModal: () => void;
}

export function Navbar({
  activeNav,
  onSelectNav,
  onOpenProjectModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="animate-fade-down relative z-30 w-full px-5 py-4 sm:px-8 sm:py-5">
      <div className="flex w-full items-center justify-between">
        {/* Left: Brand Lockup + System Online Status */}
        <div className="flex items-center gap-5 sm:gap-7">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectNav("HOME");
            }}
            className="group flex items-center select-none"
          >
            <img
              src="/images/contenaissance-logo.png"
              alt="Contenaissance — Ritz GenAI Storytelling Studios"
              className="h-9 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105 sm:h-11"
            />
          </a>

          {/* System Online Pill */}
          <div className="hidden items-center gap-2 lg:flex">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onSelectNav(item)}
                className={`group relative cursor-pointer py-1.5 text-[10.5px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 focus:outline-none ${isActive
                  ? "text-white"
                  : "text-white/45 hover:text-white/85"
                  }`}
              >
                {item}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-center rounded-full bg-gradient-to-r from-[#b98632] via-[#f5cf7a] to-[#b98632] transition-all duration-400 ease-out ${isActive
                    ? "scale-x-100 opacity-100 shadow-[0_0_8px_rgba(232,184,86,0.7)]"
                    : "scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-50"
                    }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Start A Project CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenProjectModal}
            className="group relative cursor-pointer overflow-hidden rounded-full border border-[#d4a853]/40 bg-[#0d0c09]/70 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#ebd29a] backdrop-blur-md transition-all duration-400 hover:border-[#f3cf7a]/80 hover:text-white hover:shadow-[0_0_24px_rgba(232,184,86,0.22)] focus:outline-none sm:px-5 sm:py-2.5 sm:text-[9.5px] sm:tracking-[0.22em]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f3cf7a]/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10">START A PROJECT</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/75 backdrop-blur-md transition-colors hover:border-[#d4a853]/50 hover:text-white md:hidden"
          >
            <span className="flex flex-col gap-1">
              <span
                className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${mobileMenuOpen ? "translate-y-[2.5px] rotate-45" : ""
                  }`}
              />
              <span
                className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${mobileMenuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                  }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="animate-modal-reveal mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-[#d4a853]/20 bg-[#090a10]/90 px-4 py-3 backdrop-blur-xl md:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onSelectNav(item);
                  setMobileMenuOpen(false);
                }}
                className={`cursor-pointer py-1 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors ${isActive ? "text-[#f3cf7a]" : "text-white/55 hover:text-white"
                  }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
