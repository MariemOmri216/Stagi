import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Stagi
      </div>

      <div className="nav-links">
        <a href="#accueil" className="active">Accueil</a>
        <a href="#entreprises">Entreprises</a>
        <a href="#apropos">À propos</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="login-btn">
        Connexion →
      </button>

    </nav>
  );
}

export default Navbar;