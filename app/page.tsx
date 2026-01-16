import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Proyectos from "./components/Proyectos";
import Conocimientos from "./components/Conocimientos";
import Experiencia from "./components/Experiencia";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Proyectos />
      <Conocimientos />
      <Experiencia />
      <Footer />
    </>
  );
}
