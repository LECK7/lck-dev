"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "../styles/certificados.css";

const certificados = [
  "/certificados/ews.png",
  "/certificados/automoviles.png"
];

export default function CertificadosPage() {
  const [index, setIndex] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("cv-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("cv-theme", next);
  }

  function next() {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % certificados.length);
      setFade(true);
    }, 200);
  }

  function prev() {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) =>
        prev === 0 ? certificados.length - 1 : prev - 1
      );
      setFade(true);
    }, 200);
  }

  return (
    <div className={`certWrapper ${theme}`}>
      <button
        className="themeToggle"
        onClick={toggleTheme}
        aria-label="Cambiar tema"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <img
        src={certificados[index]}
        alt={`Certificado ${index + 1}`}
        className={`certImage ${fade ? "fadeIn" : "fadeOut"}`}
        onClick={next}
      />

      <button className="nav left" onClick={prev}>
        ‹
      </button>
      <button className="nav right" onClick={next}>
        ›
      </button>

      <div className="certFooter">
        <span>
          {index + 1} / {certificados.length}
        </span>

        <Link href="/cv" className="btn back">
          ⬅️ Volver al CV
        </Link>
      </div>
    </div>
  );
}
