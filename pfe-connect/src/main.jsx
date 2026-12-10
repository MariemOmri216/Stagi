import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import App from "./App.jsx";
import Login from "./login.jsx";
import Register from "./register.jsx";
import ChoixCompte from "./ChoixCompte.jsx";
import DashboardEtudiant from "./DashboardEtudiant.jsx";
import DashboardEntreprise from "./DashboardEntreprise.jsx";
import Postuler from "./Postuler.jsx";
import ProfilEtudiant from "./profiletudiant.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(

  <StrictMode>

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/choix-compte"
          element={<ChoixCompte />}
        />

        <Route
          path="/dashboard-etudiant"
          element={<DashboardEtudiant />}
        />

        <Route
          path="/dashboard-entreprise"
          element={<DashboardEntreprise />}
        />

        <Route
          path="/postuler"
          element={<Postuler />}
        />

        <Route
          path="/profil-etudiant"
          element={<ProfilEtudiant />}
        />

      </Routes>

    </BrowserRouter>

  </StrictMode>

);