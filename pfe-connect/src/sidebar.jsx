import {
  Home,
  Building2,
  Search,
  Heart,
  UserRound,
  Settings,
  LayoutDashboard
} from "lucide-react";

import { Link } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {

  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  const connecte =
    user && sessionStorage.getItem("access_token");

  const dashboardLink = !connecte
    ? "/login"
    : user.role === "entreprise"
      ? "/dashboard-entreprise"
      : "/dashboard-etudiant";

  const profilLink = !connecte
    ? "/login"
    : user.role === "entreprise"
      ? "/dashboard-entreprise"
      : "/profil-etudiant";

  return (
    <aside className="sidebar">

      <a href="#accueil" className="sidebar-item active">
        <Home size={22} />
      </a>

      <a href="#entreprises" className="sidebar-item">
        <Building2 size={22} />
      </a>

      <a href="#recherche" className="sidebar-item">
        <Search size={22} />
      </a>

      <a href="#entreprises" className="sidebar-item">
        <Heart size={22} />
      </a>

      <Link
        to={dashboardLink}
        className="sidebar-item"
        title="Mon tableau de bord"
      >
        <LayoutDashboard size={22} />
      </Link>

      <Link
        to={profilLink}
        className="sidebar-item"
        title="Mon profil"
      >
        <UserRound size={22} />
      </Link>

      <div className="sidebar-divider"></div>

      <button
        className="sidebar-item"
        title="Paramètres"
        disabled
      >
        <Settings size={22} />
      </button>

    </aside>
  );
}