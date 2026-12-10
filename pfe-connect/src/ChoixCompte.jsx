import { Link } from "react-router-dom";
import { GraduationCap, Building2 } from "lucide-react";
import "./ChoixCompte.css";

function ChoixCompte() {
  return (
    <div className="choix-page">

      <Link to="/" className="choix-logo">
        Stagi
      </Link>

      <h1>Rejoignez Stagi.</h1>

      <p>Choisissez votre type de compte.</p>

      <div className="choix-grid">

        <div className="choix-card">

          <div className="choix-icon">
            <GraduationCap size={45} />
          </div>

          <h2>Je suis étudiant</h2>

          <p>
            Trouvez votre stage PFE, envoyez votre CV
            et suivez vos candidatures.
          </p>

          <Link
            to="/register?role=etudiant"
            className="choix-btn"
          >
            Créer mon compte →
          </Link>

        </div>

        <div className="choix-card">

          <div className="choix-icon">
            <Building2 size={45} />
          </div>

          <h2>Je suis une entreprise</h2>

          <p>
            Publiez vos offres de stage et
            recrutez vos futurs stagiaires.
          </p>

          <Link
            to="/register?role=entreprise"
            className="choix-btn"
          >
            Créer mon compte →
          </Link>

        </div>

      </div>

      <p>
        Déjà inscrit ?{" "}
        <Link to="/login">Se connecter</Link>
      </p>

    </div>
  );
}

export default ChoixCompte;