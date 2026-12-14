"use client";

import { useEffect, useState } from "react";
import type { ConstellationId } from "@/app/data/missions";

interface ConstellationNode {
  x: number;
  y: number;
  r?: number;
}

interface ConstellationSpec {
  id: ConstellationId;
  label: string;
  countLabel: string;
  positionClass: string;
  floatDelay: string;
  drawDelayMs: number;
  viewBox: string;
  widthClass: string;
  labelPos: { x: number; y: number };
  nodes: ConstellationNode[];
  path: string;
  pathLength: number;
  parallaxFactor: number;
}

const CONSTELLATIONS: ConstellationSpec[] = [
  {
    id: "CT-01",
    label: "BRAND FILMS",
    countLabel: "03 FILMS LOGGED",
    positionClass: "top-[13%] left-[5%] sm:left-[8%]",
    floatDelay: "0s",
    drawDelayMs: 350,
    viewBox: "0 0 210 175",
    widthClass: "w-[155px] sm:w-[195px] md:w-[215px]",
    labelPos: { x: 96, y: 14 },
    nodes: [
      { x: 26, y: 60, r: 2.3 },
      { x: 92, y: 24, r: 1.7 },
      { x: 158, y: 84, r: 2.0 },
      { x: 130, y: 152, r: 2.3 },
      { x: 56, y: 136, r: 2.0 },
    ],
    path: "M 26 60 L 92 24 L 158 84 L 130 152 L 56 136 Z",
    pathLength: 420,
    parallaxFactor: 14,
  },
  {
    id: "CT-04",
    label: "CAMPAIGNS",
    countLabel: "03 CAMPAIGNS LOGGED",
    positionClass: "top-[14%] right-[4%] sm:right-[6.5%]",
    floatDelay: "1.6s",
    drawDelayMs: 550,
    viewBox: "0 0 230 145",
    widthClass: "w-[165px] sm:w-[205px] md:w-[230px]",
    labelPos: { x: 112, y: 16 },
    nodes: [
      { x: 24, y: 38, r: 2.4 },
      { x: 98, y: 78, r: 2.1 },
      { x: 144, y: 30, r: 1.7 },
      { x: 192, y: 116, r: 2.4 },
    ],
    path: "M 24 38 L 98 78 L 144 30 L 192 116",
    pathLength: 270,
    parallaxFactor: 18,
  },
  {
    id: "CT-07",
    label: "SOCIAL",
    countLabel: "02 SERIES LOGGED",
    positionClass: "bottom-[13%] right-[6%] sm:right-[9%]",
    floatDelay: "0.9s",
    drawDelayMs: 750,
    viewBox: "0 0 180 112",
    widthClass: "w-[135px] sm:w-[165px] md:w-[185px]",
    labelPos: { x: 84, y: 16 },
    nodes: [
      { x: 22, y: 72, r: 1.6 },
      { x: 80, y: 34, r: 2.3 },
      { x: 152, y: 86, r: 2.4 },
    ],
    path: "M 22 72 L 80 34 L 152 86",
    pathLength: 175,
    parallaxFactor: 12,
  },
];

interface ConstellationsProps {
  pointerOffset: { x: number; y: number };
  onSelectConstellation: (id: ConstellationId) => void;
}

export function Constellations({
  pointerOffset,
  onSelectConstellation,
}: ConstellationsProps) {
  const [drawn, setDrawn] = useState(false);
  const [hoveredId, setHoveredId] = useState<ConstellationId | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {CONSTELLATIONS.map((item) => {
        const isHovered = hoveredId === item.id;
        const px = pointerOffset.x * -item.parallaxFactor;
        const py = pointerOffset.y * -item.parallaxFactor;

        return (
          <div
            key={item.id}
            className={`pointer-events-auto absolute hidden sm:block ${item.positionClass} transition-transform duration-700 ease-out`}
            style={{
              transform: `translate3d(${px}px, ${py}px, 0)`,
            }}
          >
            <button
              type="button"
              onClick={() => onSelectConstellation(item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={`Explore ${item.id} ${item.label}`}
              className="group animate-float-slow relative cursor-pointer text-left focus:outline-none"
              style={{ animationDelay: item.floatDelay }}
            >
              <svg
                viewBox={item.viewBox}
                className={`${item.widthClass} h-auto overflow-visible`}
              >
                {/* Constellation Label */}
                <text
                  x={item.labelPos.x}
                  y={item.labelPos.y}
                  className="font-mono text-[8.5px] uppercase tracking-[0.22em] transition-all duration-500"
                  fill={isHovered ? "#f3cf7a" : "rgba(255,255,255,0.42)"}
                >
                  {item.id} {"\u00A0"} {item.label}
                </text>

                {/* Hover subtle subtitle */}
                <text
                  x={item.labelPos.x}
                  y={item.labelPos.y + 11}
                  className="font-mono text-[7px] uppercase tracking-[0.18em] transition-opacity duration-300"
                  fill="rgba(232,184,86,0.85)"
                  opacity={isHovered ? 1 : 0}
                >
                  {item.countLabel} →
                </text>

                {/* Animated Constellation Line Path */}
                <path
                  d={item.path}
                  fill="none"
                  stroke={
                    isHovered
                      ? "rgba(232, 184, 86, 0.72)"
                      : "rgba(218, 195, 148, 0.24)"
                  }
                  strokeWidth={isHovered ? 1.1 : 0.75}
                  strokeDasharray={item.pathLength}
                  strokeDashoffset={drawn ? 0 : item.pathLength}
                  style={{
                    transition: `stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1) ${item.drawDelayMs}ms, stroke 0.35s ease, stroke-width 0.35s ease`,
                  }}
                />

                {/* Star Nodes */}
                {item.nodes.map((node, idx) => (
                  <g key={idx}>
                    {/* Outer Soft Halo */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={(node.r ?? 2) * (isHovered ? 4.2 : 2.8)}
                      fill={
                        isHovered
                          ? "rgba(232, 184, 86, 0.25)"
                          : "rgba(255, 244, 214, 0.14)"
                      }
                      style={{
                        opacity: drawn ? 1 : 0,
                        transition: `opacity 0.7s ease ${
                          item.drawDelayMs + idx * 140
                        }ms, r 0.35s ease, fill 0.35s ease`,
                      }}
                    />
                    {/* Core Star */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? (node.r ?? 2) * 1.35 : node.r ?? 2}
                      fill={isHovered ? "#fff5d6" : "#ffffff"}
                      style={{
                        opacity: drawn ? 1 : 0,
                        transition: `opacity 0.6s ease ${
                          item.drawDelayMs + idx * 140
                        }ms, r 0.35s ease, fill 0.35s ease`,
                      }}
                    />
                  </g>
                ))}
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
