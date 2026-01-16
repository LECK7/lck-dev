import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <p className="footerName">
          © 2026 <strong>Luis Alberto Gutierrez Taipe</strong>
        </p>

        <span className="footerDivider" />

        <p className="footerTag">LCK · Software & Web</p>

        <div className="footerContact">
          <a
            href="mailto:luisalbertogutierreztaipe96@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            luisalbertogutierreztaipe96@gmail.com
          </a>
          <span className="footerContactDivider">|</span>
          <a
            href="https://wa.me/51949570614"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <span className="footerContactDivider">|</span>
          <a
            href="https://www.linkedin.com/in/luis-alberto-gutierrez-taipe-6a5782283/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
