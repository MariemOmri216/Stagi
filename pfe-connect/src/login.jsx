import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "./api";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    const form = new FormData(e.target);

    try {
      const data = await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });

      sessionStorage.setItem(
        "access_token",
        data.access_token
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify(data.user)
      );

      if (data.user.role === "etudiant") {
        navigate("/dashboard-etudiant");
      } else {
        navigate("/dashboard-entreprise");
      }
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

        <h1>Bienvenue !</h1>
        <p>Connectez-vous à votre espace personnel.</p>

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Adresse e-mail"
            required
          />

          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Mot de passe"
            required
          />

          {erreur && (
            <p className="auth-error">{erreur}</p>
          )}

          <button
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p>
          Pas encore de compte ?{" "}
          <Link to="/choix-compte">S'inscrire</Link>
        </p>
      </div>

      <div className="auth-image"></div>
    </div>
  );
}