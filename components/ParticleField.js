"use client";

import { useEffect, useRef } from "react";

// Animated "constellation": glowing dots that drift and link up when close,
// and reach toward the mouse. Colors follow the current palette and theme.
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let width = 0, height = 0, dpr = 1, frame = 0;
    let particles = [];
    let colors = { a: "0 0% 50%", b: "0 0% 50%" };
    const pointer = { x: -9999, y: -9999 };
    const LINK = 140;

    const readColors = () => {
      const css = getComputedStyle(root);
      colors = { a: css.getPropertyValue("--brand").trim(), b: css.getPropertyValue("--brand-2").trim() };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(28, (width * height) / 15000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        alt: Math.random() < 0.35, // some dots use the second brand color
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t = 0) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }
      // links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.35;
            ctx.strokeStyle = `hsl(${colors.a} / ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        // reach toward the pointer
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK * 1.3) {
          ctx.strokeStyle = `hsl(${colors.b} / ${(1 - d / (LINK * 1.3)) * 0.6})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
      // dots (gently twinkling)
      for (const p of particles) {
        const twinkle = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(t / 900 + p.phase);
        const c = p.alt ? colors.b : colors.a;
        ctx.fillStyle = `hsl(${c} / ${0.85 * twinkle})`;
        ctx.shadowColor = `hsl(${c} / 0.9)`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = (t) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion) draw();
      else frame = requestAnimationFrame(loop);
    };

    readColors();
    resize();
    start();

    const onResize = () => { resize(); if (reduceMotion) draw(); };
    const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    const onLeave = () => { pointer.x = pointer.y = -9999; };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(frame) : start());
    // re-read colors when the theme (class) or palette (data-palette) changes
    const observer = new MutationObserver(() => { readColors(); if (reduceMotion) draw(); });
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-palette"] });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 opacity-70 dark:opacity-90" />;
}
