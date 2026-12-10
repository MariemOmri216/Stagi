import { Heart } from "lucide-react";
import "./entreprise.css";

function Entreprise({
  nom,
  domaine,
  ville,
  isFavori,
  onFavori,
  onDetails
}) {
  return (
    <div className="entreprise-card">

      <div className="entreprise-header">

        <div className="entreprise-logo">
          {nom.charAt(0)}
        </div>

        <button
          className={`favori ${isFavori ? "selected" : ""}`}
          onClick={onFavori}
          aria-label={isFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart
            size={25}
            fill={isFavori ? "currentColor" : "none"}
          />
        </button>

      </div>

      <h2>{nom}</h2>

      <span className="domaine">{domaine}</span>

      <p className="ville">
        {ville || "Ville non renseignée"}
      </p>

      <button
        className="details-btn"
        onClick={onDetails}
      >
        Découvrir l'entreprise ↗
      </button>

    </div>
  );
}

export default Entreprise;