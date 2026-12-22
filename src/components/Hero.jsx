import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7 hero-content">
            <span className="hero-tag">CLASES PARTICULARES ONLINE</span>

            <h1>
              Estudia Historia
              <span> a tu manera</span>
            </h1>

            <p style={{ color: "var(--color-white)" }}>
              Prepara un examen o ponete al dia con clases adaptadas a lo que
              necesitas aprender.
            </p>

            <a href="#materias" className="btn btn-hero">
              Arma tu clase →
            </a>
          </div>

          <div className="col-lg-5 hero-decoration">
            <img
              src="/images/imagen-portada.png"
              alt="Ilustración histórica de un libro, una columna clásica y laureles"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
