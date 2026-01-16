"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiFlutter,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiTailwindcss,
  SiDocker,
  SiOpenapiinitiative
} from "react-icons/si";

import "../styles/Conocimientos.css";

const COLS = 5;

const initialSkills = [
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "React", icon: <SiReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Flutter", icon: <SiFlutter /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Git", icon: <SiGit /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "REST APIs", icon: <SiOpenapiinitiative /> }
];

function rotateClockwise<T>(items: T[], cols: number): T[] {
  const top = items.slice(0, cols);
  const bottom = items.slice(cols).reverse();
  const path = [...top, ...bottom];
  const last = path.pop();
  if (last) path.unshift(last);
  return [...path.slice(0, cols), ...path.slice(cols).reverse()];
}

export default function Conocimientos() {
  const [skills, setSkills] = useState(initialSkills);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const interval = setInterval(() => {
      setSkills(prev => rotateClockwise(prev, COLS));
    }, 5000);

    return () => clearInterval(interval);
  }, [isMobile]);

  return (
    <section className="skills">
      <div className="skillsContainer">
        <h2>Conocimientos</h2>

        <div className="skillsGrid">
          {skills.map(skill =>
            isMobile ? (
              <div key={skill.name} className="skill">
                <span className="skillIcon">{skill.icon}</span>
                <span>{skill.name}</span>
              </div>
            ) : (
              <motion.div
                key={skill.name}
                layout
                transition={{
                  duration: 2.5,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="skill"
              >
                <span className="skillIcon">{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
