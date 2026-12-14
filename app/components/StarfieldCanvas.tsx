"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number; // depth layer 0.2 .. 1.0
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: string;
  hasGlint: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface StarfieldCanvasProps {
  pointerOffset: { x: number; y: number };
}

const STAR_TINTS = [
  "255, 255, 255", // pure white
  "255, 244, 218", // warm cream
  "245, 211, 145", // pale gold
  "216, 226, 255", // cool starlight
];

export function StarfieldCanvas({ pointerOffset }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointerOffset);

  useEffect(() => {
    pointerRef.current = pointerOffset;
  }, [pointerOffset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Generate deterministic-feeling rich star distribution
    const starCount = Math.min(340, Math.max(180, Math.floor((width * height) / 4800)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const z = 0.2 + Math.random() * 0.85;
      const isBright = i % 19 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        radius: isBright ? 1.3 + Math.random() * 1.1 : 0.4 + Math.random() * 1.05,
        baseAlpha: isBright ? 0.65 + Math.random() * 0.35 : 0.18 + Math.random() * 0.55,
        twinkleSpeed: 0.4 + Math.random() * 1.4,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: STAR_TINTS[i % 8 === 0 ? 2 : i % 5 === 0 ? 3 : i % 3 === 0 ? 1 : 0],
        hasGlint: isBright && Math.random() > 0.45,
      };
    });

    let shootingStar: ShootingStar | null = null;
    let nextMeteorAt = performance.now() + 3500;
    let smoothX = 0;
    let smoothY = 0;
    let animationFrameId = 0;
    const startTime = performance.now();

    const spawnShootingStar = () => {
      const fromLeft = Math.random() > 0.35;
      const startX = fromLeft
        ? Math.random() * width * 0.45
        : width * (0.55 + Math.random() * 0.4);
      const startY = Math.random() * height * 0.35;
      const angle = fromLeft ? 0.35 + Math.random() * 0.25 : Math.PI - (0.35 + Math.random() * 0.25);
      const speed = 7 + Math.random() * 4;
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 55,
        life: 0,
        maxLife: 48 + Math.random() * 20,
      };
    };

    const render = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      // Smooth spring lerp toward target pointer offset
      smoothX += (pointerRef.current.x - smoothX) * 0.045;
      smoothY += (pointerRef.current.y - smoothY) * 0.045;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Very subtle celestial drift
        let sx = star.x + (prefersReducedMotion ? 0 : elapsed * 1.4 * star.z);
        sx = ((sx % width) + width) % width;
        const sy = star.y;

        // Parallax offset by depth
        const px = sx - smoothX * 26 * star.z;
        const py = sy - smoothY * 20 * star.z;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Subtle cross-glint on standout stars
        if (star.hasGlint && alpha > 0.55) {
          const glintSize = star.radius * 4.2;
          const gradH = ctx.createLinearGradient(px - glintSize, py, px + glintSize, py);
          gradH.addColorStop(0, `rgba(${star.tint}, 0)`);
          gradH.addColorStop(0.5, `rgba(${star.tint}, ${(alpha * 0.45).toFixed(3)})`);
          gradH.addColorStop(1, `rgba(${star.tint}, 0)`);
          ctx.fillStyle = gradH;
          ctx.fillRect(px - glintSize, py - 0.4, glintSize * 2, 0.8);

          const gradV = ctx.createLinearGradient(px, py - glintSize, px, py + glintSize);
          gradV.addColorStop(0, `rgba(${star.tint}, 0)`);
          gradV.addColorStop(0.5, `rgba(${star.tint}, ${(alpha * 0.45).toFixed(3)})`);
          gradV.addColorStop(1, `rgba(${star.tint}, 0)`);
          ctx.fillStyle = gradV;
          ctx.fillRect(px - 0.4, py - glintSize, 0.8, glintSize * 2);
        }
      }

      // Occasional subtle shooting star
      if (!prefersReducedMotion) {
        if (!shootingStar && now > nextMeteorAt) {
          spawnShootingStar();
          nextMeteorAt = now + 7000 + Math.random() * 6500;
        }

        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const progress = shootingStar.life / shootingStar.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(shootingStar.vx, shootingStar.vy);
          const tailX = shootingStar.x - (shootingStar.vx / mag) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / mag) * shootingStar.length;

          const meteorGrad = ctx.createLinearGradient(
            tailX,
            tailY,
            shootingStar.x,
            shootingStar.y
          );
          meteorGrad.addColorStop(0, "rgba(245, 211, 145, 0)");
          meteorGrad.addColorStop(0.7, `rgba(245, 211, 145, ${(fade * 0.28).toFixed(3)})`);
          meteorGrad.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.85).toFixed(3)})`);

          ctx.strokeStyle = meteorGrad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(shootingStar.x, shootingStar.y);
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
