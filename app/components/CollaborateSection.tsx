"use client";

import { RevealOnScroll } from "./RevealOnScroll";

interface CollaborateSectionProps {
  onOpenProjectModal: () => void;
}

export function CollaborateSection({
  onOpenProjectModal,
}: CollaborateSectionProps) {
  return (
    <section
      id="collaborate"
      className="relative z-20 flex min-h-[540px] w-full flex-col items-center justify-center overflow-hidden px-6 py-28 text-center sm:min-h-[600px] sm:py-36"
    >
      {/* Warm Horizon Space Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/space-bg-glow.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,5,8,0.92) 0%, rgba(4,5,8,0.35) 35%, rgba(4,5,8,0.15) 75%, rgba(4,5,8,0.4) 100%)",
          }}
        />
      </div>

      {/* Dramatic Vertical Golden Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 flex justify-center"
      >
        {/* Crisp Vertical Beam Core */}
        <div
          className="animate-ray-y h-full w-[2px]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(232,184,86,0.35) 28%, rgba(255,244,210,0.92) 55%, rgba(240,196,101,0.85) 100%)",
            boxShadow: "0 0 28px 6px rgba(232,184,86,0.35)",
          }}
        />
        {/* Soft Horizon Golden Glow Dome */}
        <div
          className="animate-star-breathe absolute -bottom-16 h-56 w-[440px] rounded-full blur-[55px] sm:w-[580px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 80%, rgba(232,184,86,0.42) 0%, rgba(195,138,52,0.18) 45%, transparent 78%)",
          }}
        />
      </div>

      {/* Content */}
      <RevealOnScroll className="relative z-10 flex flex-col items-center">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-[#c9a35e]/85">
          MISSION CT-10 · AWAITING LAUNCH
        </p>

        <h2 className="mt-5 max-w-2xl text-[clamp(2.2rem,5.2vw,3.8rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
          Your Brand Could Be
          <br />
          Our Next Great Mission.
        </h2>

        <button
          type="button"
          onClick={onOpenProjectModal}
          className="group relative mt-9 inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-[#e8b856] px-7 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#08080a] shadow-[0_0_32px_rgba(232,184,86,0.45)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#f5cf7a] hover:shadow-[0_0_45px_rgba(245,207,122,0.65)] focus:outline-none"
        >
          <span>LET&apos;S COLLABORATE</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </RevealOnScroll>

      {/* Bottom Horizon Separator Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232,184,86,0.28) 50%, transparent 100%)",
        }}
      />
    </section>
  );
}
