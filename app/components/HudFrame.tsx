"use client";

interface HudFrameProps {
  onOpenArchive: () => void;
}

export function HudFrame({ onOpenArchive }: HudFrameProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {/* Subtle 4-Corner Viewport Brackets */}
      <div className="animate-fade-up absolute inset-x-5 top-[72px] bottom-6 sm:inset-x-8 sm:top-[78px] sm:bottom-8"
        style={{ animationDelay: "180ms" }}
      >
        {/* Top Left */}
        <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-white/15 transition-colors duration-500" />
        {/* Top Right */}
        <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-white/15 transition-colors duration-500" />
        {/* Bottom Left */}
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/15 transition-colors duration-500" />
        {/* Bottom Right */}
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/15 transition-colors duration-500" />
      </div>

      {/* Bottom Telemetry Bar */}
      <div
        className="animate-fade-up absolute inset-x-7 bottom-7 flex items-center justify-between sm:inset-x-12 sm:bottom-10"
        style={{ animationDelay: "700ms" }}
      >
        {/* Celestial Coordinates */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 sm:text-[9.5px]">
          <span>RA 05h 35m 17s</span>
          <span>DEC -05° 23&apos; 28&quot;</span>
        </div>

        {/* Archive Index Trigger */}
        <button
          type="button"
          onClick={onOpenArchive}
          className="pointer-events-auto group flex cursor-pointer items-center gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 hover:text-[#f3cf7a] focus:outline-none sm:text-[9.5px]"
        >
          <span>ARCHIVE INDEX</span>
          <span className="text-white/50 transition-colors duration-300 group-hover:text-[#f3cf7a]">
            08 MISSIONS LOGGED
          </span>
        </button>
      </div>
    </div>
  );
}
