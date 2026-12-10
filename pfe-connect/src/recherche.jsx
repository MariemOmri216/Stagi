import "./recherche.css";

function Recherche({ recherche, setRecherche }) {
  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Rechercher une entreprise..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
    </div>
  );
}

export default Recherche;