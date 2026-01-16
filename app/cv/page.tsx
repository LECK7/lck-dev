"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "../styles/cv.css";

export default function CVPage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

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

  return (
    <div className={`cvWrapper ${theme}`}>
      {/* Toggle tema */}
      <button
        className="themeToggle"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        aria-label="Cambiar tema"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <main className="cvPage">
        <header className="cvHeader">
          <h1>LUIS ALBERTO GUTIERREZ TAIPE</h1>
          <p>
            📍 Huancayo, Perú · 💼{" "}
            <a
              href="https://linkedin.com/in/luis-alberto-gutierrez-taipe"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>{" "}
            · ✉️ luisalbertogutierreztaipe96@gmail.com · 📞 +51 949 570 614
          </p>
        </header>

        <section className="cvIntro">
          <img src="/logos/eu3.jpeg" alt="Foto CV" />
          <p>
            Estudiante de Ingeniería de Sistemas e Informática (9no ciclo) con
            experiencia en desarrollo de aplicaciones web y backend. He diseñado
            e implementado sistemas de gestión, APIs REST y plataformas web usando
            React, Next.js y PostgreSQL, y aplicaciones en Flutter para Android,
            logrando mejoras medibles en rendimiento, organización de datos y
            escalabilidad.
          </p>
        </section>

        <section className="cvSection">
          <h2>EXPERIENCIA PREPROFESIONAL</h2>

          <div className="cvJob">
            <div className="cvJobHeader">
              <strong>Enviroweather Solutions S.A.</strong>
              <span>Jul 2025 – Dic 2025</span>
            </div>
            <span className="cvSub">
              Trabajador en Sistemas (Prácticas) · Huancayo
            </span>
            <ul>
              <li>Soporte técnico a usuarios (hardware y software).</li>
              <li>Mantenimiento preventivo y correctivo de equipos.</li>
              <li>Administración de sistemas Windows.</li>
              <li>Gestión de usuarios, accesos y permisos.</li>
              <li>524 horas de experiencia práctica en TI.</li>
            </ul>
          </div>

          <div className="cvJob">
            <div className="cvJobHeader">
              <strong>Automóviles S.A. (Toyota)</strong>
              <span>Dic 2024 – Feb 2025</span>
            </div>
            <span className="cvSub">
              Soporte de Sistemas (Prácticas) · Huancayo
            </span>
            <ul>
              <li>Soporte técnico a personal administrativo y operativo.</li>
              <li>Configuración y mantenimiento de equipos.</li>
              <li>Gestión de incidencias de software.</li>
            </ul>
          </div>
        </section>

        <section className="cvSection">
          <h2>EDUCACIÓN</h2>
          <div className="cvRow">
            <strong>Universidad Continental</strong>
            <span>2022 – Presente (9no ciclo)</span>
          </div>
          <p>Ingeniería de Sistemas e Informática · Huancayo, Perú</p>
        </section>

        <section className="cvSkills">
          <div>
            <h3>HABILIDADES TÉCNICAS</h3>
            <p>
              JavaScript, Python, SQL<br />
              PostgreSQL, MySQL<br />
              Git, GitHub, Postman<br />
              CI/CD básico, diseño responsive<br />
              Excel (avanzado), Power BI
            </p>
          </div>

          <div>
            <h3>SKILLS ADICIONALES</h3>
            <p>
              Español — Nativo<br />
              Inglés — Básico<br />
              Comunicación efectiva con equipos técnicos y no técnicos
            </p>
          </div>
        </section>
      </main>

      <div className="cvActionsBottom">
        <a
          href="/cv/CV - LUIS ALBERTO GUTIERREZ TAIPE.pdf"
          download
          className="btn primary"
        >
          ⬇️ Descargar CV (PDF)
        </a>

        <Link href="/certificados" className="btn secondary">
          📜 Ver certificados
        </Link>

        <Link href="/" className="btn ghost">
          ⬅️ Volver al inicio
        </Link>
      </div>
    </div>
  );
}
