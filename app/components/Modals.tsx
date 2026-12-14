"use client";

import { useState } from "react";
import { MISSIONS, type ConstellationId } from "@/app/data/missions";

interface MissionArchiveModalProps {
  isOpen: boolean;
  filterConstellation: ConstellationId | "ALL";
  onChangeFilter: (filter: ConstellationId | "ALL") => void;
  onClose: () => void;
}

const FILTERS: { id: ConstellationId | "ALL"; label: string }[] = [
  { id: "ALL", label: "ALL MISSIONS (08)" },
  { id: "CT-01", label: "CT-01 · BRAND FILMS" },
  { id: "CT-04", label: "CT-04 · CAMPAIGNS" },
  { id: "CT-07", label: "CT-07 · SOCIAL" },
];

export function MissionArchiveModal({
  isOpen,
  filterConstellation,
  onChangeFilter,
  onClose,
}: MissionArchiveModalProps) {
  if (!isOpen) return null;

  const filtered =
    filterConstellation === "ALL"
      ? MISSIONS
      : MISSIONS.filter((m) => m.constellation === filterConstellation);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mission Archive"
    >
      <div
        className="animate-modal-reveal relative max-h-[84vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-[#e8b856]/25 bg-[#090a10]/95 shadow-[0_0_60px_rgba(232,184,86,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#e8b856]">
              ARCHIVE INDEX · CHAPTER 03
            </p>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-white">
              Logged Missions
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:border-[#e8b856]/60 hover:text-white"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 px-6 py-3">
          {FILTERS.map((f) => {
            const active = filterConstellation === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onChangeFilter(f.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
                  active
                    ? "border-[#e8b856]/70 bg-[#e8b856]/15 text-[#f7d98e]"
                    : "border-white/10 bg-white/[0.02] text-white/45 hover:border-white/25 hover:text-white/80"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Mission Grid */}
        <div className="grid max-h-[58vh] gap-3 overflow-y-auto p-6 sm:grid-cols-2">
          {filtered.map((mission) => (
            <div
              key={mission.id}
              className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-[#e8b856]/45 hover:bg-[#e8b856]/[0.04]"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#e8b856]/80">
                <span>
                  {mission.code} · {mission.constellation}
                </span>
                <span className="text-white/35">{mission.year}</span>
              </div>
              <h3 className="mt-2 text-base font-medium text-white transition-colors group-hover:text-[#f7d98e]">
                {mission.title}
              </h3>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                {mission.client} — {mission.category}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                {mission.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StartProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StartProjectModal({ isOpen, onClose }: StartProjectModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Start a Project"
    >
      <div
        className="animate-modal-reveal relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#e8b856]/30 bg-[#090a10]/95 p-6 shadow-[0_0_60px_rgba(232,184,86,0.14)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#e8b856]">
              MISSION BRIEFING
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
              Start a <span className="italic text-[#e8b856]">Project.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:border-[#e8b856]/60 hover:text-white"
          >
            CLOSE
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300">
              TRANSMISSION LOGGED
            </p>
            <p className="mt-2 text-sm text-white/80">
              Our producers will coordinate your mission orbit within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 cursor-pointer rounded-full border border-[#e8b856]/40 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3cf7a] hover:bg-[#e8b856]/10"
            >
              RETURN TO ORBIT
            </button>
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                Name / Studio
              </label>
              <input
                type="text"
                required
                placeholder="Alex Vance — Horizon Labs"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-[#e8b856]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="alex@horizon.io"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-[#e8b856]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                Mission Scope
              </label>
              <textarea
                rows={3}
                required
                placeholder="Cinematic brand film, AI-powered launch campaign..."
                className="mt-1.5 w-full resize-none rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-[#e8b856]/60 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full border border-[#e8b856]/55 bg-[#e8b856]/15 py-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#f7d98e] transition-all duration-300 hover:bg-[#e8b856]/25 hover:text-white hover:shadow-[0_0_24px_rgba(232,184,86,0.22)]"
            >
              LAUNCH TRANSMISSION
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
