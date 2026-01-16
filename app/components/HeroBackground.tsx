"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  element: HTMLDivElement;
}

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particleCount = 50;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const div = document.createElement("div");
      div.className = "particle";

      const size = 6 + Math.random() * 10;
      const x = Math.random() * container.clientWidth;
      const y = Math.random() * container.clientHeight;
      const speedX = (Math.random() - 0.5) * 0.3;
      const speedY = (Math.random() - 0.5) * 0.3;

      div.style.width = `${size}px`;
      div.style.height = `${size}px`;
      div.style.left = `${x}px`;
      div.style.top = `${y}px`;
      div.style.opacity = `${0.3 + Math.random() * 0.5}`;
      div.style.background = `hsl(${30 + Math.random() * 20}, 70%, 70%)`;

      container.appendChild(div);

      particles.push({ x, y, size, speedX, speedY, element: div });
    }

    particlesRef.current = particles;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };
    container.addEventListener("mousemove", handleMouseMove);

    let animationFrame: number;
    const animateParticles = () => {
      particlesRef.current.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Interacción con el mouse
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const angle = Math.atan2(dy, dx);
          const force = (100 - dist) / 50;
          p.x -= Math.cos(angle) * force;
          p.y -= Math.sin(angle) * force;
        }

        if (p.x > container.clientWidth) p.x = 0;
        if (p.x < 0) p.x = container.clientWidth;
        if (p.y > container.clientHeight) p.y = 0;
        if (p.y < 0) p.y = container.clientHeight;

        p.element.style.transform = `translate(${p.x}px, ${p.y}px)`;
      });

      animationFrame = requestAnimationFrame(animateParticles);
    };

    animateParticles();

    return () => {
      cancelAnimationFrame(animationFrame);
      container.removeEventListener("mousemove", handleMouseMove);
      particles.forEach(p => container.removeChild(p.element));
    };
  }, []);

  return <div ref={containerRef} className="heroBg"></div>;
}
