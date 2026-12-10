import { Link } from "react-router-dom";
import {
  X,
  Building2,
  MapPin,
  Briefcase,
  Globe,
  Send
} from "lucide-react";

import "./EntrepriseDetails.css";

function EntrepriseDetails({ entreprise, onClose }) {

  if (!entreprise) return null;

  return (
    <div className="details-overlay" onClick={onClose}>

      <div
        className="details-modal"
        onClick={e => e.stopPropagation()}
      >

        <button
          className="details-close"
          onClick={onClose}
          aria-label="Fermer"
        >
          <X size={24} />
        </button>

        <div className="details-header">

          <div className="details-icon">
            <Building2 size={40} />
          </div>

          <h1>{entreprise.nom}</h1>

          <p>{entreprise.domaine}</p>

        </div>

        <div className="details-info">

          <div>
            <MapPin size={20} />
            <span>
              {entreprise.ville || "Tunisie"}
            </span>
          </div>

          <div>
            <Briefcase size={20} />
            <span>{entreprise.domaine}</span>
          </div>

        </div>

        <div className="details-section">

          <h2>À propos de l'entreprise</h2>

          <p>
            {entreprise.description ||
              "Découvrez cette entreprise et explorez les possibilités de stage dans votre domaine de spécialisation."}
          </p>

        </div>

        <div className="details-section">

          <h2>Domaines d'activité</h2>

          <div className="details-tags">

            {(entreprise.domaines || [entreprise.domaine])
              .filter(Boolean)
              .map((domaine, index) => (

                <span key={index}>
                  {domaine}
                </span>

              ))}

          </div>

        </div>

        <div className="details-section">

          <h2>Candidature de stage PFE</h2>

          <p>
            Envoyez votre CV et votre message de motivation
            directement à cette entreprise depuis Stagi.
          </p>

        </div>

        <div className="details-actions">

          {entreprise.siteWeb && (

            <a
              href={entreprise.siteWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="details-website"
            >
              <Globe size={18} />
              Site officiel
            </a>

          )}

          <Link
            to={`/postuler?entreprise=${encodeURIComponent(
              entreprise.nom
            )}`}
            className="details-apply"
          >
            <Send size={18} />
            Postuler maintenant
          </Link>

        </div>

      </div>

    </div>
  );
}

export default EntrepriseDetails;