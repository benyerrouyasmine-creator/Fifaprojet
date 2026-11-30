import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import RouteProtegee from "./components/RouteProtegee";
import Accueil from "./pages/Accueil";
import APropos from "./pages/APropos";
import Connexion from "./pages/auth/Connexion";
import Inscription from "./pages/auth/Inscription";
import Deconnexion from "./pages/auth/Deconnexion";
import ListeChampionnats from "./pages/championnats/ListeChampionnats";
import DetailChampionnat from "./pages/championnats/DetailChampionnat";
import FormulaireChampionnat from "./pages/championnats/FormulaireChampionnat";
import ListeClubs from "./pages/clubs/ListeClubs";
import DetailClub from "./pages/clubs/DetailClub";
import FormulaireClub from "./pages/clubs/FormulaireClub";
import ListeJoueurs from "./pages/joueurs/ListeJoueurs";
import DetailJoueur from "./pages/joueurs/DetailJoueur";
import FormulaireJoueur from "./pages/joueurs/FormulaireJoueur";
import ListeMatchs from "./pages/matchs/ListeMatchs";
import DetailMatch from "./pages/matchs/DetailMatch";
import FormulaireMatch from "./pages/matchs/FormulaireMatch";

function App() {
  return <Routes>
    {/* Pages publiques (sans barre de navigation) */}
    <Route path="/login" element={<Connexion/>}/>
    <Route path="/register" element={<Inscription/>}/>
    <Route path="/logout" element={<Deconnexion/>}/>

    {/* Pages protégées (avec barre de navigation) */}
    <Route element={<RouteProtegee><Layout/></RouteProtegee>}>
      <Route path="/" element={<Accueil/>}/>
      <Route path="/about" element={<APropos/>}/>

      <Route path="/leagues" element={<ListeChampionnats/>}/>
      <Route path="/leagues/:id" element={<DetailChampionnat/>}/>
      <Route path="/addLeague" element={<FormulaireChampionnat/>}/>
      <Route path="/leagues/:id/edit" element={<FormulaireChampionnat edit/>}/>

      <Route path="/clubs" element={<ListeClubs/>}/>
      <Route path="/clubs/:id" element={<DetailClub/>}/>
      <Route path="/addclub" element={<FormulaireClub/>}/>
      <Route path="/clubs/:id/edit" element={<FormulaireClub edit/>}/>

      <Route path="/players" element={<ListeJoueurs/>}/>
      <Route path="/players/:id" element={<DetailJoueur/>}/>
      <Route path="/addplayer" element={<FormulaireJoueur/>}/>
      <Route path="/players/:id/edit" element={<FormulaireJoueur edit/>}/>

      <Route path="/matchs" element={<ListeMatchs/>}/>
      <Route path="/matchs/:id" element={<DetailMatch/>}/>
      <Route path="/addMatch" element={<FormulaireMatch/>}/>
      <Route path="/matchs/:id/edit" element={<FormulaireMatch edit/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}

export default App;
