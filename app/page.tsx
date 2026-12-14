"use client";

import { useCallback, useEffect, useState } from "react";
import { CentralStar } from "./components/CentralStar";
import { CollaborateSection } from "./components/CollaborateSection";
import { Constellations } from "./components/Constellations";
import { FeaturedMissions } from "./components/FeaturedMissions";
import { HudFrame } from "./components/HudFrame";
import { MissionArchive } from "./components/MissionArchive";
import { MissionArchiveModal, StartProjectModal } from "./components/Modals";
import { Navbar, type NavItem } from "./components/Navbar";
import { SiteFooter } from "./components/SiteFooter";
import { StarfieldCanvas } from "./components/StarfieldCanvas";
import type {
  ArchiveMissionItem,
  ConstellationId,
  FeaturedMissionItem,
} from "./data/missions";

const NAV_TARGET_IDS: Record<NavItem, string> = {
  HOME: "top",
  ABOUT: "about",
  SERVICES: "mission-archive",
  PORTFOLIO: "featured-missions",
  BLOG: "stories",
  CONTACT: "collaborate",
};

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavItem>("HOME");
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<ConstellationId | "ALL">("ALL");
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const handleSelectNav = useCallback((item: NavItem) => {
    setActiveNav(item);
    const targetId = NAV_TARGET_IDS[item];
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setPointerOffset({ x: nx, y: ny });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setPointerOffset({ x: 0, y: 0 });
  }, []);

  const handleSelectConstellation = useCallback((id: ConstellationId) => {
    setArchiveFilter(id);
    setArchiveOpen(true);
  }, []);

  const handleOpenArchive = useCallback(() => {
    setArchiveFilter("ALL");
    setArchiveOpen(true);
  }, []);

  const handleExploreFeatured = useCallback((mission: FeaturedMissionItem) => {
    if (mission.code.includes("CT-01")) setArchiveFilter("CT-01");
    else if (mission.code.includes("CT-02")) setArchiveFilter("CT-04");
    else setArchiveFilter("CT-07");
    setArchiveOpen(true);
  }, []);

  const handleSelectArchiveCard = useCallback((mission: ArchiveMissionItem) => {
    if (mission.code === "CT-01" || mission.code === "CT-04" || mission.code === "CT-07") {
      setArchiveFilter(mission.code);
    } else {
      setArchiveFilter("ALL");
    }
    setArchiveOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setArchiveOpen(false);
        setProjectModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#040508]"
    >
      {/* Space Background Layer + Subtle Deep-Space Vignette */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/space-bg-top.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(44, 34, 48, 0.24) 0%, rgba(16, 17, 28, 0.16) 40%, rgba(4, 5, 8, 0.88) 84%)",
          }}
        />
      </div>

      {/* Interactive Multi-Layer Starfield */}
      <StarfieldCanvas pointerOffset={pointerOffset} />

      {/* Section 0: Full-Viewport Cosmic Hero */}
      <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden">
        {/* Interactive Constellation Overlays */}
        <Constellations
          pointerOffset={pointerOffset}
          onSelectConstellation={handleSelectConstellation}
        />

        {/* Architectural HUD Brackets & Telemetry */}
        <HudFrame onOpenArchive={handleOpenArchive} />

        {/* Top Navigation */}
        <Navbar
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenProjectModal={() => setProjectModalOpen(true)}
        />

        {/* Hero Centerpiece */}
        <main className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-4 text-center sm:pb-20">
          {/* Central Glowing Star & Diffraction Crosshair */}
          <div className="mb-8 sm:mb-10">
            <CentralStar pointerOffset={pointerOffset} />
          </div>

          <div className="flex flex-col items-center">
            <div
              className="animate-fade-up flex flex-wrap items-center justify-center gap-4 font-mono text-[9.5px] uppercase tracking-[0.28em] text-[#c9a35e]/85 sm:gap-6 sm:text-[10.5px]"
              style={{ animationDelay: "180ms" }}
            >
              <span>PORTFOLIO</span>
              <span className="text-[#c9a35e]/40">·</span>
              <span>CHAPTER 03</span>
              <span className="text-[#c9a35e]/40">·</span>
              <span>THE MISSIONS</span>
            </div>

            <h1 className="mt-4 flex flex-col items-center sm:mt-5">
              <span
                className="animate-fade-up block text-[clamp(2.55rem,5.8vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
                style={{ animationDelay: "300ms" }}
              >
                Our Work.
              </span>
              <span
                className="animate-fade-up block"
                style={{ animationDelay: "430ms" }}
              >
                <span className="gold-shimmer-text inline-block pb-1 text-[clamp(2.55rem,5.8vw,4.35rem)] font-normal italic leading-[1.12] tracking-[-0.02em] drop-shadow-[0_0_28px_rgba(232,184,86,0.18)]">
                  Beyond Imagination.
                </span>
              </span>
            </h1>

            <p
              className="animate-fade-up mt-4 max-w-[520px] text-[13px] font-light leading-[1.65] tracking-[0.01em] text-white/55 sm:mt-5 sm:text-[15px]"
              style={{ animationDelay: "560ms" }}
            >
              Explore cinematic stories, AI-powered campaigns, and creative
              experiences built for tomorrow.
            </p>
          </div>
        </main>
      </section>

      {/* Section 1: Featured Missions */}
      <FeaturedMissions onExploreMission={handleExploreFeatured} />

      {/* Section 2: Navigate the Mission Archive */}
      <MissionArchive onSelectMission={handleSelectArchiveCard} />

      {/* Section 3: Collaborate CTA */}
      <CollaborateSection onOpenProjectModal={() => setProjectModalOpen(true)} />

      {/* Section 4: Google Top Stories Banner + Footer */}
      <SiteFooter />

      {/* Modals */}
      <MissionArchiveModal
        isOpen={archiveOpen}
        filterConstellation={archiveFilter}
        onChangeFilter={setArchiveFilter}
        onClose={() => setArchiveOpen(false)}
      />

      <StartProjectModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </div>
  );
}
