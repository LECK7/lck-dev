import "../styles/Proyectos.css";

const projects = [
  {
    title: "Landing Page Automóviles",
    desc: "Landing moderna optimizada para conversión.",
    size: "horizontal",
    image: "/proyectos/toyota.png",
    link: "https://toyota-landing-page-xi.vercel.app/"
  },
  {
    title: "App Mobil Panaderia Delicia",
    desc: "Aplicación mobil para ventas de panaderia.",
    size: "small",
    image: "/proyectos/delicia.png",
    link: null
  },
  {
    title: "Load-Media",
    desc: "Aplicación Mobil para gestión de reservas de equipos",
    size: "small",
    image: "/proyectos/loadmedia.png",
    link: null
  },
  {
    title: "App Web Administracion de panadería",
    desc: "Sistema web para negocio de panaderia.",
    size: "horizontal",
    image: "/proyectos/panaderia.png",
    link: null
  },
  {
    title: "Abbys Rescate",
    desc: "Juego 3D bajo el agua en UNITY",
    size: "horizontal",
    image: "/proyectos/abbys.png",
    link: "https://play.unity.com/es/games/50bec639-229e-46f6-bf04-bc986f958149/abbys-rescate"
  },
  {
    title: "Landing Page Alfalfa-Shows",
    desc: "Landing page para eventos.",
    size: "small",
    image: "/proyectos/alfalfa.png",
    link: "https://alfalfa-shows.vercel.app/"
  }
];

export default function Proyectos() {
  return (
    <section id="projects" className="projects">
      <div className="projectsContainer">
        <h2>Proyectos Académicos</h2>

        <div className="projectsGrid">
          {projects.map((p, i) => {
            const CardWrapper = p.link ? "a" : "div";

            return (
              <CardWrapper
                key={i}
                {...(p.link
                  ? {
                      href: p.link,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }
                  : {})}
                className={`card ${p.size} ${!p.link ? "disabled" : ""}`}
              >
                <div
                  className="cardMedia"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
                <div className="cardOverlay" />
                <div className="cardContent">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
