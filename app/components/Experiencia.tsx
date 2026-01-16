import "../styles/Experiencia.css";

const companies = [
  "/logos/ews.png",
  "/logos/automoviles.png"
];

export default function Experiencia() {
  return (
    <section className="experience">
      <div className="experienceContainer">
        <h2>Experiencia</h2>

        <div className="carousel">
            <div className="track">
                {companies.map((logo, i) => (
                <div key={i} className="logoItem">
                    <img src={logo} alt="empresa" />
                </div>
                ))}
            </div>
            </div>
      </div>
    </section>
  );
}

