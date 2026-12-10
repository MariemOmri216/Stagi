import "./hero.css";
import background from "./assets/background.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(242,238,231,0.95), rgba(242,238,231,0.1)), url(${background})`
      }}
    >
      <div className="hero-content">

        <span className="hero-label">
          ÉTUDIANTS — ENTREPRISES — AVENIR
        </span>

        <h1>
          Votre avenir <br />
          commence <span>ici.</span>
        </h1>

        <p>
          Découvrez les entreprises et startups en Tunisie
          qui correspondent à votre spécialité.
        </p>

        <a href="#entreprises" className="hero-btn">
          Explorer les entreprises →
        </a>

      </div>
    </section>
  );
}

export default Hero;