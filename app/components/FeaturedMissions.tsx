"use client";

import { useState } from "react";
import { FEATURED_MISSIONS, type FeaturedMissionItem } from "@/app/data/missions";
import { RevealOnScroll } from "./RevealOnScroll";

interface FeaturedMissionsProps {
  onExploreMission: (mission: FeaturedMissionItem) => void;
}

export function FeaturedMissions({ onExploreMission }: FeaturedMissionsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="featured-missions"
      className="relative z-20 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Section Header */}
      <RevealOnScroll>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c9a35e]/85">
              01 / MISSION HIGHLIGHTS
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4.4vw,3.1rem)] font-semibold tracking-[-0.025em] text-white">
              Featured missions.
            </h2>
          </div>
          <p className="font-mono text-[9.5px] tracking-[0.16em] text-white/30">
            Scroll <span className="mx-1.5 text-[#c9a35e]/50">·</span> each
            visual drifts on a slower parallax layer
          </p>
        </div>
      </RevealOnScroll>

      {/* Alternating Mission Rows */}
      <div className="mt-14 space-y-20 sm:mt-18 sm:space-y-28">
        {FEATURED_MISSIONS.map((mission, index) => {
          const isImageLeft = mission.align === "left";
          const isHovered = hoveredId === mission.id;

          return (
            <RevealOnScroll key={mission.id} delayMs={index * 70}>
              <article
                onMouseEnter={() => setHoveredId(mission.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                {/* Visual Frame */}
                <div
                  className={`relative md:col-span-7 ${
                    isImageLeft ? "md:order-1" : "md:order-2"
                  }`}
                >
                  {/* Outer Architectural Corner Brackets */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2.5 -left-2.5 z-10 h-4 w-4 border-t border-l transition-colors duration-500 ${
                      isHovered ? "border-[#e8b856]/80" : "border-[#c9a35e]/35"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2.5 -right-2.5 z-10 h-4 w-4 border-t border-r transition-colors duration-500 ${
                      isHovered ? "border-[#e8b856]/80" : "border-[#c9a35e]/35"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-2.5 -left-2.5 z-10 h-4 w-4 border-b border-l transition-colors duration-500 ${
                      isHovered ? "border-[#e8b856]/80" : "border-[#c9a35e]/35"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2.5 -bottom-2.5 z-10 h-4 w-4 border-r border-b transition-colors duration-500 ${
                      isHovered ? "border-[#e8b856]/80" : "border-[#c9a35e]/35"
                    }`}
                  />

                  <div
                    onClick={() => onExploreMission(mission)}
                    className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[2px] border border-white/10 bg-[#0b0c12]"
                  >
                    <img
                      src={mission.image}
                      alt={mission.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle Dark Edge Vignette */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 transition-opacity duration-500 group-hover:opacity-75"
                    />

                    {/* Optional Brand Watermark on 01 */}
                    {mission.showLogoMark && (
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded bg-black/35 px-2 py-1 backdrop-blur-xs">
                        <span className="font-[family-name:var(--font-display)] text-base font-bold leading-none text-[#e8b856]">
                          R
                        </span>
                        <span className="h-2 w-2 rounded-full border border-[#e8b856]/70" />
                      </div>
                    )}

                    {/* Top-Right Mission Code Badge */}
                    <div className="absolute top-4 right-4 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/75">
                      {mission.badge}
                    </div>

                    {/* Bottom-Left Preview Pill */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md transition-all duration-300 group-hover:border-[#e8b856]/60 group-hover:text-[#f7d98e]">
                      <span className="inline-block h-1.5 w-1.5 rounded-xs bg-[#e8b856]" />
                      <span>PREVIEW · HOVER</span>
                    </div>
                  </div>
                </div>

                {/* Mission Editorial Details */}
                <div
                  className={`md:col-span-5 ${
                    isImageLeft ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"
                  }`}
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#c9a35e]/90">
                    {mission.code}
                  </p>

                  <div className="mt-1 select-none text-[clamp(3.2rem,5.5vw,4.6rem)] font-light leading-none tracking-[-0.04em] text-white/12">
                    {mission.number}
                  </div>

                  <h3 className="mt-2 text-[clamp(1.65rem,3vw,2.2rem)] font-semibold tracking-[-0.02em] text-white">
                    {mission.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/40">
                    {mission.category}
                  </p>

                  <p className="mt-4 max-w-sm text-[13px] font-light leading-[1.7] text-white/55">
                    {mission.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => onExploreMission(mission)}
                    className="group mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#d4a853]/35 bg-[#0c0b09]/70 px-5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#ebd29a] transition-all duration-300 hover:border-[#f3cf7a]/80 hover:bg-[#e8b856]/10 hover:text-white focus:outline-none"
                  >
                    <span>EXPLORE MISSION</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
