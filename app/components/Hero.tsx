import Image from "next/image";
import Link from "next/link";
import "../styles/Hero.css";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    <section className="hero">
      <HeroBackground />

      <div className="heroContainer heroGrid">
        <div className="heroText">
          <h1 className="heroTitle animateTitle">
            Luis Alberto Gutierrez Taipe
          </h1>

          <p className="heroSubtitle">
            Soy estudiante de Ingeniería de Sistemas e Informática.
          </p>

          <div className="heroActions">
            <a href="#projects" className="primaryBtn">
              Ver proyectos
            </a>
            <a href="/cv" className="secondaryBtn">
              CV
            </a>
          </div>
        </div>

        <div className="heroImage">
          <Image
            src="/logos/eu3.jpeg"
            alt="Foto de LCK"
            width={320}
            height={320}
            className="profileImage"
            priority
          />
        </div>
      </div>
    </section>
  );
}
