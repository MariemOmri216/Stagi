import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest } from "./api";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const role = params.get("role") === "entreprise"
    ? "entreprise"
    : "etudiant";

  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    const form = new FormData(e.target);

    try {
      await apiRequest("/register", {
        method: "POST",
        body: JSON.stringify({
          nom: form.get("nom"),
          email: form.get("email"),
          password: form.get("password"),
          universite: form.get("universite"),
          specialite: form.get("specialite"),
          role: role,
        }),
      });

      navigate("/login");
    } catch (error) {
      setErreur(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-form">
        <Link to="/" className="auth-logo">
          Stagi
        </Link>

        <h1>Créer un compte</h1>

        <p>Rejoignez la communauté Stagi.</p>

        {role === "entreprise" ? (
          <p>
            Les comptes entreprises sont soumis à validation.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              className="auth-input"
              name="nom"
              placeholder="Nom et prénom"
              required
            />

            <input
              className="auth-input"
              name="email"
              type="email"
              placeholder="Adresse e-mail"
              required
            />

            <input
              className="auth-input"
              name="universite"
              placeholder="Université"
              required
            />

            <input
              className="auth-input"
              name="specialite"
              placeholder="Spécialité"
              required
            />

            <input
              className="auth-input"
              name="password"
              type="password"
              placeholder="Mot de passe (8 caractères minimum)"
              minLength={8}
              required
            />

            {erreur && (
              <p className="auth-error">{erreur}</p>
            )}

            <button
              className="auth-btn"
              disabled={loading}
            >
              {loading ? "Inscription..." : "S'inscrire"}
            </button>
          </form>
        )}

        <p>
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>

      <div className="auth-image"></div>
    </div>
  );
}