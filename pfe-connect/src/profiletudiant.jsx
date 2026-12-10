import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Pencil, Save } from "lucide-react";
import { apiRequest } from "./api.js";
import "./ProfilEtudiant.css";

export default function ProfilEtudiant() {

  const navigate = useNavigate();

  const [profil, setProfil] = useState(null);
  const [modification, setModification] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  useEffect(() => {

    const user = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (!user || user.role !== "etudiant" ||
        !sessionStorage.getItem("access_token")) {
      navigate("/login");
      return;
    }

    apiRequest("/profil/etudiant")
      .then(data => setProfil(data))
      .catch(error => setErreur(error.message));

  }, [navigate]);

  function changerChamp(e) {
    setProfil(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  async function enregistrer(e) {
    e.preventDefault();

    setErreur("");
    setMessage("");

    try {
      await apiRequest("/profil/etudiant", {
        method: "PUT",
        body: JSON.stringify(profil)
      });

      const user = JSON.parse(
        localStorage.getItem("currentUser")
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...user,
          nom: profil.nom
        })
      );

      setModification(false);
      setMessage("Profil enregistré avec succès !");

    } catch (error) {
      setErreur(error.message);
    }
  }

  if (!profil) {
    return (
      <div className="profil-page">
        <p>{erreur || "Chargement du profil..."}</p>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="profil-page">

      <header className="profil-header">

        <Link to="/" className="profil-logo">
          Stagi
        </Link>

        <Link
          to="/dashboard-etudiant"
          className="profil-retour"
        >
          Mon tableau de bord
        </Link>

      </header>

      <section className="profil-banner">

        <div className="profil-avatar">
          <UserRound size={55} />
        </div>

        <div>
          <span className="profil-label">
            ESPACE ÉTUDIANT
          </span>

          <h1>{profil.nom}</h1>

          <p>{profil.specialite}</p>

          <p>{profil.universite}</p>
        </div>

      </section>

      <form
        className="profil-card"
        onSubmit={enregistrer}
      >

        <div className="profil-card-header">

          <h2>Informations personnelles</h2>

          {!modification && (
            <button
              type="button"
              className="profil-btn"
              onClick={() => {
                setModification(true);
                setMessage("");
              }}
            >
              <Pencil size={17} />
              Modifier mon profil
            </button>
          )}

        </div>

        {message && (
          <p className="profil-success">{message}</p>
        )}

        {erreur && (
          <p className="profil-error">{erreur}</p>
        )}

        <div className="profil-grid">

          {[
            ["nom", "Nom et prénom"],
            ["email", "Adresse e-mail"],
            ["universite", "Université"],
            ["specialite", "Spécialité"],
            ["telephone", "Téléphone"],
            ["ville", "Ville"]
          ].map(([champ, label]) => (

            <div className="profil-field" key={champ}>

              <label>{label}</label>

              <input
                name={champ}
                value={profil[champ] || ""}
                onChange={changerChamp}
                disabled={!modification || champ === "email"}
                placeholder="Non renseigné"
                required={["nom", "universite", "specialite"].includes(champ)}
              />

            </div>

          ))}

        </div>

        <div className="profil-field">

          <label>À propos de moi</label>

          <textarea
            name="bio"
            value={profil.bio}
            onChange={changerChamp}
            disabled={!modification}
            placeholder="Présentez-vous..."
            rows={4}
          />

        </div>

        <div className="profil-field">

          <label>Compétences</label>

          {modification ? (

            <input
              name="competences"
              value={profil.competences}
              onChange={changerChamp}
              placeholder="React, Python, SQL..."
            />

          ) : (

            <div className="profil-competences">

              {profil.competences
                .split(",")
                .filter(c => c.trim())
                .map((c, i) => (
                  <span key={i}>{c.trim()}</span>
                ))}

              {!profil.competences && (
                <p>Aucune compétence renseignée.</p>
              )}

            </div>

          )}

        </div>

        {modification && (

          <button
            type="submit"
            className="profil-btn profil-save"
          >
            <Save size={18} />
            Enregistrer les modifications
          </button>

        )}

      </form>

    </div>
  );
}