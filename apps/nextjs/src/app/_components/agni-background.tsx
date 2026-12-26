"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
};

export function AgniBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;
    let particles: Particle[] = [];
    const colors = ["#176BFF", "#E53955", "#32DFFF", "#FFFFFF"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.min(115, Math.floor(width / 5)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: Math.random() * 1.8 + 0.35,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        alpha: Math.random() * 0.58 + 0.18,
        life: Math.random() * 100,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      frame += 0.006;

      // Fine moving light trails.
      for (let i = 0; i < 4; i++) {
        const y = height * (0.22 + i * 0.19) + Math.sin(frame * 1.3 + i) * 42;
        const gradient = context.createLinearGradient(0, y - 80, width, y + 80);
        gradient.addColorStop(0, "rgba(23,107,255,0)");
        gradient.addColorStop(0.35, i % 2 ? "rgba(50,223,255,0.10)" : "rgba(229,57,85,0.10)");
        gradient.addColorStop(0.72, "rgba(23,107,255,0.07)");
        gradient.addColorStop(1, "rgba(23,107,255,0)");
        context.beginPath();
        context.moveTo(-40, y);
        context.bezierCurveTo(width * 0.25, y - 100, width * 0.62, y + 100, width + 40, y - 30);
        context.strokeStyle = gradient;
        context.lineWidth = 1.2;
        context.stroke();
      }

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life += 0.018;
        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;

        const pulse = 0.72 + Math.sin(particle.life) * 0.28;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius * pulse, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.globalAlpha = particle.alpha * pulse;
        context.shadowBlur = 12;
        context.shadowColor = particle.color;
        context.fill();
        context.globalAlpha = 1;
        context.shadowBlur = 0;
      }

      // Occasional diagonal energy streaks.
      if (!reducedMotion && Math.floor(frame * 100) % 170 === 0) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const streak = context.createLinearGradient(x, y, x + 95, y - 45);
        streak.addColorStop(0, "rgba(50,223,255,0)");
        streak.addColorStop(0.5, "rgba(50,223,255,0.75)");
        streak.addColorStop(1, "rgba(50,223,255,0)");
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + 95, y - 45);
        context.strokeStyle = streak;
        context.lineWidth = 1.4;
        context.stroke();
      }

      if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="agni-canvas" aria-hidden="true" />;
}
