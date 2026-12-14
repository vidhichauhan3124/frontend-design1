"use client";

interface CentralStarProps {
  pointerOffset: { x: number; y: number };
}

export function CentralStar({ pointerOffset }: CentralStarProps) {
  const parallaxX = pointerOffset.x * -12;
  const parallaxY = pointerOffset.y * -10;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex items-center justify-center transition-transform duration-700 ease-out"
      style={{
        transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
      }}
    >
      {/* Deep ambient violet-indigo & warm bronze cosmic haze */}
      <div className="animate-nebula absolute h-[420px] w-[620px] rounded-full opacity-60 blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(232,184,86,0.16) 0%, rgba(126,95,148,0.12) 38%, rgba(36,42,74,0.08) 62%, transparent 80%)",
        }}
      />

      {/* Secondary warm golden-peach inner corona */}
      <div
        className="animate-star-breathe absolute h-[210px] w-[210px] rounded-full blur-[28px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,245,222,0.52) 0%, rgba(232,193,120,0.26) 36%, rgba(155,112,68,0.09) 66%, transparent 100%)",
        }}
      />

      {/* Crisp horizontal diffraction spike */}
      <div
        className="animate-ray-x absolute h-[1px] w-[320px] sm:w-[440px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,244,214,0.15) 22%, rgba(255,250,235,0.85) 50%, rgba(255,244,214,0.15) 78%, transparent 100%)",
        }}
      />

      {/* Crisp vertical diffraction spike */}
      <div
        className="animate-ray-y absolute h-[250px] w-[1px] sm:h-[310px]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(255,244,214,0.12) 20%, rgba(255,250,235,0.8) 50%, rgba(255,244,214,0.12) 80%, transparent 100%)",
        }}
      />

      {/* Core star point */}
      <div
        className="animate-star-in relative h-2.5 w-2.5 rounded-full bg-white"
        style={{
          boxShadow:
            "0 0 12px 3px rgba(255,252,240,0.95), 0 0 36px 10px rgba(240,196,101,0.55)",
        }}
      />
    </div>
  );
}
