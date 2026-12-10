import { useState, useEffect } from "react";
import Navbar from "./navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Hero from "./Hero.jsx";
import Entreprise from "./Entreprise.jsx";
import Recherche from "./Recherche.jsx";
import EntrepriseDetails from "./EntrepriseDetails.jsx";
import catalogue from "./entreprises.js";
import { apiRequest } from "./api.js";
import "./App.css";

function App() {
  const [entreprises, setEntreprises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  const [domaine, setDomaine] = useState("");
  const [ville, setVille] = useState("");
  const [recherche, setRecherche] = useState("");
  const [afficherFavoris, setAfficherFavoris] = useState(false);
  const [entrepriseSelectionnee, setEntrepriseSelectionnee] =
    useState(null);

  const [favoris, setFavoris] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("favoris") || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    async function chargerEntreprises() {
      try {
        const data = await apiRequest("/entreprises");

        setEntreprises(
          data.map(e => {
            const info = catalogue.find(
              c => c.nom === e.nom
            );

            return {
              ...info,
              ...e,
              domaines: info?.domaines || [e.domaine],
              site: e.site_web || info?.site || ""
            };
          })
        );
      } catch (error) {
        setEntreprises(catalogue);
        setErreur(
          `API indisponible : ${error.message}. Annuaire de démonstration affiché.`
        );
      } finally {
        setLoading(false);
      }
    }

    chargerEntreprises();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "favoris",
      JSON.stringify(favoris)
    );
  }, [favoris]);

  function toggleFavori(nom) {
    setFavoris(prev =>
      prev.includes(nom)
        ? prev.filter(f => f !== nom)
        : [...prev, nom]
    );
  }

  const domaines = [
    ...new Set(
      entreprises.flatMap(e => e.domaines || [e.domaine])
    )
  ].filter(Boolean).sort();

  const villes = [
    ...new Set(entreprises.map(e => e.ville))
  ].filter(Boolean).sort();

  const resultats = entreprises.filter(e =>
    (domaine === "" ||
      e.domaine === domaine ||
      e.domaines?.includes(domaine)) &&

    (ville === "" || e.ville === ville) &&

    e.nom.toLowerCase().includes(
      recherche.toLowerCase()
    ) &&

    (!afficherFavoris || favoris.includes(e.nom))
  );

  return (
    <div className="app" id="accueil">

      <Navbar />

      <div className="main-layout">

        <Sidebar />

        <main className="main-content">

          <Hero />

          <section id="entreprises">

            <h1>Découvrez les entreprises</h1>

            <div
              className="filters-container"
              id="recherche"
            >

              <Recherche
                recherche={recherche}
                setRecherche={setRecherche}
              />

              <select
                value={domaine}
                onChange={e => setDomaine(e.target.value)}
              >
                <option value="">Tous les domaines</option>

                {domaines.map(d => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <select
                value={ville}
                onChange={e => setVille(e.target.value)}
              >
                <option value="">Toutes les villes</option>

                {villes.map(v => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

            </div>

            <div className="favoris-tabs">

              <button
                className={!afficherFavoris ? "active" : ""}
                onClick={() => setAfficherFavoris(false)}
              >
                Toutes les entreprises
              </button>

              <button
                className={afficherFavoris ? "active" : ""}
                onClick={() => setAfficherFavoris(true)}
              >
                ♡ Mes favoris ({favoris.length})
              </button>

            </div>

            {loading && <p>Chargement des entreprises...</p>}

            {erreur && (
              <p className="auth-error">{erreur}</p>
            )}

            {!loading && !erreur && (
              <p className="results-count">
                {resultats.length} entreprises trouvées
              </p>
            )}

            <div className="entreprises-grid">

              {resultats.map(e => (
                <Entreprise
                  key={e.id}
                  nom={e.nom}
                  domaine={e.domaine}
                  ville={e.ville}
                  isFavori={favoris.includes(e.nom)}
                  onFavori={() => toggleFavori(e.nom)}
                  onDetails={() =>
                    setEntrepriseSelectionnee(e)
                  }
                />
              ))}

            </div>

            {!loading &&
              !erreur &&
              resultats.length === 0 && (
                <p>Aucune entreprise trouvée.</p>
              )}

          </section>

        </main>

      </div>

      <EntrepriseDetails
        entreprise={entrepriseSelectionnee}
        onClose={() => setEntrepriseSelectionnee(null)}
      />

    </div>
  );
}

export default App;