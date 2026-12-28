import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-description">
            <h3 className="footer-brand">
              MD ~ Clases de Historia
            </h3>

            <a href="#" className="footer-contact">
              Volver al inicio ↑
            </a>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} MD ~ Clases de Historia.
            Todos los derechos reservados.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
