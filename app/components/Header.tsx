import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="headerInner">
        <h2 className="logo">LAGT</h2>

        <nav className="nav">
          <a href="/cv">CV</a>
          <a href="#projects">Proyectos</a>
          <a
            href="https://wa.me/51949570614"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
