import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "./api.js";
import "./Dashboard.css";

export default function DashboardEtudiant() {
  const navigate = useNavigate();

  const [candidatures, setCandidatures] = useState([]);
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  async function chargerCandidatures() {
    setLoading(true);
    setErreur("");

    try {
      const data = await apiRequest(
        "/candidatures/etudiant"
      );

      setCandidatures(data);
    } catch (error) {
      setErreur(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (
      !user ||
      user.role !== "etudiant" ||
      !sessionStorage.getItem("access_token")
    ) {
      navigate("/login");
      return;
    }

    chargerCandidatures();
  }, [navigate]);

  function logout() {
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("access_token");
    navigate("/login");
  }

  if (!user) return null;

  const acceptees = candidatures.filter(
    (c) => c.statut === "Acceptée"
  ).length;

  const refusees = candidatures.filter(
    (c) => c.statut === "Refusée"
  ).length;

  const attente = candidatures.filter(
    (c) => c.statut === "En attente"
  ).length;

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <Link to="/" className="dashboard-logo">
          Stagi
        </Link>

        <button className="logout-btn" onClick={logout}>
          Déconnexion
        </button>
      </header>

      <section className="dashboard-banner">
        <h1>Bienvenue, {user.nom} !</h1>

        <p>
          Gérez vos candidatures et trouvez votre stage PFE.
        </p>

        <Link to="/" className="dash-btn">
          Explorer les entreprises
        </Link>
      </section>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{candidatures.length}</h2>
          <p>Candidatures envoyées</p>
        </div>

        <div className="stat-card">
          <h2>{attente}</h2>
          <p>En attente</p>
        </div>

        <div className="stat-card">
          <h2>{acceptees}</h2>
          <p>Acceptées</p>
        </div>

        <div className="stat-card">
          <h2>{refusees}</h2>
          <p>Refusées</p>
        </div>

      </div>

      <section className="dashboard-panel">

        <div className="panel-heading">
          <h2>Mes candidatures</h2>

          <button
            className="refresh-btn"
            onClick={chargerCandidatures}
          >
            Actualiser
          </button>
        </div>

        {loading && <p>Chargement...</p>}

        {erreur && (
          <p className="dashboard-error">{erreur}</p>
        )}

        {!loading &&
          !erreur &&
          candidatures.length === 0 && (
            <p>Aucune candidature envoyée.</p>
          )}

        {candidatures.map((c) => (
          <div className="candidature-row" key={c.id}>

            <div>
              <h3>{c.entreprise}</h3>

              <p>
                Envoyée le{" "}
                {new Date(c.date).toLocaleDateString("fr-FR")}
              </p>

              <p>{c.message}</p>
            </div>

            <span
              className={`statut ${
                c.statut === "Acceptée"
                  ? "accepted"
                  : c.statut === "Refusée"
                  ? "rejected"
                  : "pending"
              }`}
            >
              {c.statut}
            </span>

          </div>
        ))}

      </section>

    </div>
  );
}