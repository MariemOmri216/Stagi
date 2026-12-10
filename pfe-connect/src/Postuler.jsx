import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import { apiRequest } from "./api.js";
import "./Auth.css";

export default function Postuler() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const entreprise = params.get("entreprise") || "";

  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    try {
      await apiRequest("/candidatures", {
        method: "POST",
        body: JSON.stringify({
          entreprise: entreprise,
          message: message
        })
      });

      alert("Candidature envoyée avec succès !");
      navigate("/dashboard-etudiant");

    } catch (error) {
      setErreur(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (
    !user ||
    user.role !== "etudiant" ||
    !sessionStorage.getItem("access_token")
  ) {
    return (
      <div className="auth-page">
        <div className="auth-form">
          <h1>Connexion étudiant requise</h1>
          <p>Connectez-vous pour envoyer votre candidature.</p>

          <Link to="/login" className="auth-btn">
            Se connecter
          </Link>

          <Link to="/">Retour à l'accueil</Link>
        </div>

        <div className="auth-image"></div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-form">

        <Link to="/" className="auth-logo">
          Stagi
        </Link>

        <h1>Candidature spontanée</h1>

        <p>Postuler chez {entreprise}</p>

        <form onSubmit={handleSubmit}>

          <label>Nom et prénom</label>
          <input
            className="auth-input"
            value={user.nom}
            readOnly
          />

          <label>Adresse e-mail</label>
          <input
            className="auth-input"
            value={user.email}
            readOnly
          />

          <label>Entreprise</label>
          <input
            className="auth-input"
            value={entreprise}
            readOnly
          />

          <label>Message de motivation</label>
          <textarea
            className="auth-input"
            rows={6}
            placeholder="Présentez votre motivation..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          {erreur && (
            <p className="auth-error">{erreur}</p>
          )}

          <button
            className="auth-btn"
            disabled={loading || !entreprise}
          >
            {loading
              ? "Envoi en cours..."
              : "Envoyer ma candidature"}
          </button>

        </form>

        <Link to="/">Retour aux entreprises</Link>

      </div>

      <div className="auth-image"></div>
    </div>
  );
}