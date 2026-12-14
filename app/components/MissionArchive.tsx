"use client";

import { useMemo, useState } from "react";
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_MISSIONS,
  EXTRA_ARCHIVE_MISSIONS,
  type ArchiveCategory,
  type ArchiveMissionItem,
} from "@/app/data/missions";
import { RevealOnScroll } from "./RevealOnScroll";

interface MissionArchiveProps {
  onSelectMission: (mission: ArchiveMissionItem) => void;
}

export function MissionArchive({ onSelectMission }: MissionArchiveProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ArchiveCategory>("ALL PROJECTS");
  const [sortOrder, setSortOrder] = useState<"NEWEST FIRST" | "CODE ORDER">(
    "NEWEST FIRST"
  );
  const [loadedMore, setLoadedMore] = useState(false);

  const visibleMissions = useMemo(() => {
    const base = loadedMore
      ? [...ARCHIVE_MISSIONS, ...EXTRA_ARCHIVE_MISSIONS]
      : ARCHIVE_MISSIONS;

    const filtered =
      selectedCategory === "ALL PROJECTS"
        ? base
        : base.filter((m) => m.filterGroup === selectedCategory);

    if (sortOrder === "CODE ORDER") {
      return [...filtered].sort((a, b) => a.code.localeCompare(b.code));
    }
    return [...filtered].sort((a, b) => b.year - a.year);
  }, [selectedCategory, sortOrder, loadedMore]);

  // Split into 3 columns to match the staggered masonry rhythm
  const columns = useMemo(() => {
    const cols: [ArchiveMissionItem[], ArchiveMissionItem[], ArchiveMissionItem[]] = [
      [],
      [],
      [],
    ];
    if (selectedCategory === "ALL PROJECTS" && sortOrder === "NEWEST FIRST") {
      visibleMissions.forEach((m) => {
        cols[m.column - 1].push(m);
      });
    } else {
      visibleMissions.forEach((m, idx) => {
        cols[idx % 3].push(m);
      });
    }
    return cols;
  }, [visibleMissions, selectedCategory, sortOrder]);

  return (
    <section
      id="mission-archive"
      className="relative z-20 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Header */}
      <RevealOnScroll>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c9a35e]/85">
              02 / MISSION ARCHIVE
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
              Navigate the
              <br />
              Mission Archive.
            </h2>
          </div>

          <p className="max-w-xs font-mono text-[9.5px] leading-relaxed tracking-[0.14em] text-white/35 md:text-right">
            Filter by world. Every mission is plotted with its own code and
            coordinates.
          </p>
        </div>
      </RevealOnScroll>

      {/* Filter Bar + Sort */}
      <RevealOnScroll delayMs={80}>
        <div className="mt-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-[#0a0b10]/85 p-1.5 backdrop-blur-md">
            {ARCHIVE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-300 focus:outline-none sm:px-4 ${
                    isActive
                      ? "bg-[#e8b856] font-medium text-[#08080b] shadow-[0_0_16px_rgba(232,184,86,0.35)]"
                      : "text-white/45 hover:text-white/85"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) =>
                prev === "NEWEST FIRST" ? "CODE ORDER" : "NEWEST FIRST"
              )
            }
            className="inline-flex cursor-pointer items-center gap-2 self-start font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-[#f3cf7a] focus:outline-none lg:self-auto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span>SORT · {sortOrder}</span>
            <span className="text-[8px]">▾</span>
          </button>
        </div>
      </RevealOnScroll>

      {/* 3-Column Staggered Masonry Grid */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {columns.map((colItems, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-5">
            {colItems.map((item, itemIdx) => (
              <RevealOnScroll key={item.id} delayMs={colIdx * 70 + itemIdx * 80}>
                <article
                  onClick={() => onSelectMission(item)}
                  className={`group relative w-full cursor-pointer overflow-hidden rounded-lg border bg-[#090a0f] transition-all duration-500 ${
                    item.isVideo
                      ? "border-[#e8b856]/40 hover:border-[#f3cf7a] hover:shadow-[0_0_32px_rgba(232,184,86,0.16)]"
                      : "border-white/10 hover:border-[#e8b856]/55 hover:shadow-[0_0_28px_rgba(232,184,86,0.12)]"
                  } ${item.aspectClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  {/* Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35 transition-opacity duration-500 group-hover:from-black/95"
                  />

                  {/* Top Row: Code + Status Dot */}
                  <div className="absolute inset-x-4 top-3.5 flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70">
                      {item.code}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e8b856] opacity-75 transition-transform duration-300 group-hover:scale-125 group-hover:opacity-100" />
                  </div>

                  {/* Center Play Icon for Video Cards */}
                  {item.isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#f3cf7a] group-hover:bg-[#e8b856]/25">
                        <svg
                          viewBox="0 0 24 24"
                          className="ml-0.5 h-4 w-4 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Bottom Details */}
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="mb-2 translate-y-2 text-[11px] font-light text-white/75 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.hoverNote}
                    </p>
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-[#e8b856]/90">
                          {item.categoryLabel}
                        </p>
                        <h3 className="mt-1 text-base font-medium tracking-tight text-white">
                          {item.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#f3cf7a] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        VIEW MISSION →
                      </span>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        ))}
      </div>

      {/* Load More Trigger */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setLoadedMore((prev) => !prev)}
          className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-[#e8b856]/60 hover:text-[#f7d98e] focus:outline-none"
        >
          {loadedMore ? "SHOW LESS MISSIONS −" : "LOAD MORE MISSIONS +"}
        </button>
      </div>
    </section>
  );
}
