export type ConstellationId = "CT-01" | "CT-04" | "CT-07";

export type ArchiveCategory =
  | "ALL PROJECTS"
  | "AI BRAND FILMS"
  | "CREATIVE CAMPAIGNS"
  | "DIGITAL CONTENT"
  | "VISUAL IDENTITY"
  | "AI EXPERIENCES";

export interface Mission {
  id: string;
  code: string;
  constellation: ConstellationId;
  category: string;
  title: string;
  client: string;
  year: string;
  summary: string;
}

export interface FeaturedMissionItem {
  id: string;
  number: string;
  code: string;
  badge: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  align: "left" | "right";
  showLogoMark?: boolean;
}

export interface ArchiveMissionItem {
  id: string;
  code: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<ArchiveCategory, "ALL PROJECTS">;
  hoverNote: string;
  image: string;
  imageAlt: string;
  column: 1 | 2 | 3;
  aspectClass: string;
  isVideo?: boolean;
  year: number;
}

export const FEATURED_MISSIONS: FeaturedMissionItem[] = [
  {
    id: "feat-01",
    number: "01",
    code: "MISSION CT-01",
    badge: "CT-01  ·  01 / 03",
    title: "Echoes of Rhythm",
    category: "AI BRAND FILM",
    summary:
      "A high-impact desert anthem uniting live percussion choreography with generative golden-hour light simulation for global theatrical release.",
    image: "/images/mission-drummer.jpg",
    imageAlt: "Traditional drummer in golden sunlight lens flare",
    align: "left",
    showLogoMark: true,
  },
  {
    id: "feat-02",
    number: "02",
    code: "MISSION CT-02",
    badge: "CT-02  ·  02 / 03",
    title: "Abyssal Reverie",
    category: "CREATIVE CAMPAIGN",
    summary:
      "An ethereal underwater launch campaign exploring weightlessness, volumetric caustic light, and spatial acoustic immersion.",
    image: "/images/mission-underwater.jpg",
    imageAlt: "Swimmer silhouette suspended in deep blue underwater light rays",
    align: "right",
  },
  {
    id: "feat-03",
    number: "03",
    code: "MISSION CT-03",
    badge: "CT-03  ·  03 / 03",
    title: "Aurum Nocturne",
    category: "DIGITAL CONTENT",
    summary:
      "Macro-cinematic product storytelling crafted with liquid gold particle dynamics and tactile obsidian stone reflections.",
    image: "/images/mission-perfume.jpg",
    imageAlt: "Amber glass perfume bottle resting on wet dark slate stone",
    align: "left",
  },
];

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  "ALL PROJECTS",
  "AI BRAND FILMS",
  "CREATIVE CAMPAIGNS",
  "DIGITAL CONTENT",
  "VISUAL IDENTITY",
  "AI EXPERIENCES",
];

export const ARCHIVE_MISSIONS: ArchiveMissionItem[] = [
  {
    id: "arch-01",
    code: "CT-01",
    title: "Iris & Soul",
    categoryLabel: "AI BRAND FILM",
    filterGroup: "AI BRAND FILMS",
    hoverNote: "Hyper-macro beauty film directed with neural lighting.",
    image: "/images/archive-eye.jpg",
    imageAlt: "Macro portrait of human eye in warm golden light",
    column: 1,
    aspectClass: "aspect-[3/4]",
    year: 2026,
  },
  {
    id: "arch-04",
    code: "CT-04",
    title: "Sunfire Beat",
    categoryLabel: "MUSIC VIDEO",
    filterGroup: "AI BRAND FILMS",
    hoverNote: "Short context line appears on hover",
    image: "/images/mission-drummer.jpg",
    imageAlt: "Sunlit percussionist performance",
    column: 2,
    aspectClass: "aspect-[16/10]",
    isVideo: true,
    year: 2026,
  },
  {
    id: "arch-07",
    code: "CT-07",
    title: "Festival of Sparks",
    categoryLabel: "CREATIVE CAMPAIGN",
    filterGroup: "CREATIVE CAMPAIGNS",
    hoverNote: "3D animated festive anthology across 14 global markets.",
    image: "/images/archive-diyas.jpg",
    imageAlt: "Stylized 3D animated characters holding glowing clay lamps",
    column: 3,
    aspectClass: "aspect-[1/1]",
    year: 2026,
  },
  {
    id: "arch-05",
    code: "CT-05",
    title: "Neon Dusk Frames",
    categoryLabel: "AI EXPERIENCE",
    filterGroup: "AI EXPERIENCES",
    hoverNote: "Interactive multi-camera storyboard experience.",
    image: "/images/archive-street.jpg",
    imageAlt: "Cinematic woman walking through warm sunset neon street",
    column: 1,
    aspectClass: "aspect-[16/10]",
    year: 2025,
  },
  {
    id: "arch-06",
    code: "CT-06",
    title: "Maelstrom Horizon",
    categoryLabel: "DIGITAL CONTENT",
    filterGroup: "DIGITAL CONTENT",
    hoverNote: "Volumetric cosmic storm simulation in 8K.",
    image: "/images/archive-vortex.jpg",
    imageAlt: "Turquoise swirling cosmic storm clouds over dark mountains",
    column: 2,
    aspectClass: "aspect-[3/4]",
    year: 2026,
  },
  {
    id: "arch-08",
    code: "CT-08",
    title: "Genesis Spark",
    categoryLabel: "VISUAL IDENTITY",
    filterGroup: "VISUAL IDENTITY",
    hoverNote: "Brand identity and motion language for human-AI synergy.",
    image: "/images/archive-hands.jpg",
    imageAlt: "Human hand and robotic hand meeting in an electric blue spark",
    column: 3,
    aspectClass: "aspect-[1/1]",
    year: 2026,
  },
];

export const EXTRA_ARCHIVE_MISSIONS: ArchiveMissionItem[] = [
  {
    id: "arch-09",
    code: "CT-02",
    title: "Abyssal Drift",
    categoryLabel: "CREATIVE CAMPAIGN",
    filterGroup: "CREATIVE CAMPAIGNS",
    hoverNote: "Underwater spatial campaign with live light caustics.",
    image: "/images/mission-underwater.jpg",
    imageAlt: "Swimmer in deep ocean rays",
    column: 1,
    aspectClass: "aspect-[16/10]",
    year: 2025,
  },
  {
    id: "arch-10",
    code: "CT-03",
    title: "Amber Elixir",
    categoryLabel: "DIGITAL CONTENT",
    filterGroup: "DIGITAL CONTENT",
    hoverNote: "Luxury fragrance launch film and 3D social capsules.",
    image: "/images/mission-perfume.jpg",
    imageAlt: "Amber perfume bottle on dark slate",
    column: 2,
    aspectClass: "aspect-[16/10]",
    year: 2025,
  },
];

export const MISSIONS: Mission[] = [
  {
    id: "solaris-odyssey",
    code: "MSN-01",
    constellation: "CT-01",
    category: "Brand Films",
    title: "Echoes of Rhythm",
    client: "Aether Dynamics",
    year: "2026",
    summary:
      "A 4-minute anamorphic brand film blending live percussion with generative golden-hour lighting pipelines.",
  },
  {
    id: "obsidian-monolith",
    code: "MSN-02",
    constellation: "CT-01",
    category: "Brand Films",
    title: "Iris & Soul",
    client: "Krono Atelier",
    year: "2026",
    summary:
      "Macro beauty cinema exploring human expression through ultra-high-resolution optical storytelling.",
  },
  {
    id: "velvet-horizon",
    code: "MSN-03",
    constellation: "CT-01",
    category: "Brand Films",
    title: "Sunfire Beat",
    client: "Polestar Studio",
    year: "2025",
    summary:
      "Nocturnal desert anthology shot on 65mm digital sensors, celebrating rhythm and motion.",
  },
  {
    id: "neural-symphony",
    code: "MSN-04",
    constellation: "CT-04",
    category: "Campaigns",
    title: "Abyssal Reverie",
    client: "DeepWave Audio",
    year: "2026",
    summary:
      "Global AI-driven interactive campaign turning listener biometrics into real-time underwater visuals.",
  },
  {
    id: "prism-protocol",
    code: "MSN-05",
    constellation: "CT-04",
    category: "Campaigns",
    title: "Festival of Sparks",
    client: "Vanguard Labs",
    year: "2026",
    summary:
      "Multi-market 3D character campaign orchestrated across volumetric billboards worldwide.",
  },
  {
    id: "echoes-of-europa",
    code: "MSN-06",
    constellation: "CT-04",
    category: "Campaigns",
    title: "Neon Dusk Frames",
    client: "Orbital Horizon",
    year: "2025",
    summary:
      "Transmedia storytelling experience uniting interactive street cinema with serialized episodes.",
  },
  {
    id: "lumina-reels",
    code: "MSN-07",
    constellation: "CT-07",
    category: "Social",
    title: "Aurum Nocturne",
    client: "Maison Sol",
    year: "2026",
    summary:
      "Episodic vertical cinema series achieving 42M organic views through tactile pacing and golden-hour grading.",
  },
  {
    id: "pulse-capsules",
    code: "MSN-08",
    constellation: "CT-07",
    category: "Social",
    title: "Genesis Spark",
    client: "Arcane Wearables",
    year: "2025",
    summary:
      "Real-time visual identity system pairing AI motion choreography with interactive community remixes.",
  },
];
