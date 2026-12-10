import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "./api.js";
import "./Dashboard.css";

export default function DashboardEntreprise() {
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
        "/candidatures/entreprise"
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
      user.role !== "entreprise" ||
      !sessionStorage.getItem("access_token")
    ) {
      navigate("/login");
      return;
    }

    chargerCandidatures();
  }, [navigate]);

  async function changerStatut(id, statut) {
    try {
      await apiRequest(
        `/candidatures/${id}/statut`,
        {
          method: "PATCH",
          body: JSON.stringify({ statut })
        }
      );

      await chargerCandidatures();
    } catch (error) {
      setErreur(error.message);
    }
  }

  function logout() {
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("access_token");
    navigate("/login");
  }

  if (!user || user.role !== "entreprise") {
    return null;
  }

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
          Consultez les candidatures et trouvez
          vos futurs stagiaires.
        </p>
      </section>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{candidatures.length}</h2>
          <p>Candidatures reçues</p>
        </div>

        <div className="stat-card">
          <h2>
            {candidatures.filter(
              c => c.statut === "En attente"
            ).length}
          </h2>
          <p>En attente</p>
        </div>

        <div className="stat-card">
          <h2>
            {candidatures.filter(
              c => c.statut === "Acceptée"
            ).length}
          </h2>
          <p>Acceptées</p>
        </div>

        <div className="stat-card">
          <h2>
            {candidatures.filter(
              c => c.statut === "Refusée"
            ).length}
          </h2>
          <p>Refusées</p>
        </div>

      </div>

      <section className="dashboard-panel">

        <div className="panel-heading">
          <h2>Candidatures reçues</h2>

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
            <p>Aucune candidature reçue.</p>
          )}

        {candidatures.map(c => (
          <div className="candidat-card" key={c.id}>

            <h3>{c.nom}</h3>

            <p><strong>Email :</strong> {c.email}</p>

            <p>
              <strong>Université :</strong> {c.universite}
            </p>

            <p>
              <strong>Spécialité :</strong> {c.specialite}
            </p>

            <p>
              <strong>Message :</strong> {c.message}
            </p>

            <p>
              <strong>Date :</strong>{" "}
              {new Date(c.date).toLocaleDateString("fr-FR")}
            </p>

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

            <div className="decision-buttons">

              <button
                className="accept-btn"
                onClick={() =>
                  changerStatut(c.id, "Acceptée")
                }
              >
                Accepter
              </button>

              <button
                className="reject-btn"
                onClick={() =>
                  changerStatut(c.id, "Refusée")
                }
              >
                Refuser
              </button>

              <button
                className="pending-btn"
                onClick={() =>
                  changerStatut(c.id, "En attente")
                }
              >
                En attente
              </button>

            </div>
          </div>
        ))}

      </section>
    </div>
  );
}