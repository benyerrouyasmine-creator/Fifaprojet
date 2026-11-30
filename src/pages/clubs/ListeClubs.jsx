import React from "react";
import { useDispatch, useSelector } from "react-redux";
import EnTetePage from "../../components/EnTetePage";
import BarreOutils from "../../components/BarreOutils";
import CarteClub from "../../components/CarteClub";
import { trierPar, nomChampionnat } from "../../utils/aides";

export default function ListeClubs() {
  const { clubs, leagues, players } = useSelector(s => s);
  const dispatch = useDispatch();
  const [recherche, setRecherche] = React.useState("");
  const [championnat, setChampionnat] = React.useState("all");
  const [minJoueurs, setMinJoueurs] = React.useState("all");
  const [ordre, setOrdre] = React.useState("name-asc");

  const nbJoueurs = club => players.filter(p => p.clubId === club.id).length;
  const accesseurs = { name: c => c.name, league: c => nomChampionnat(leagues, c.leagueId), players: nbJoueurs };

  const visibles = trierPar(
    clubs
      .filter(c => `${c.name} ${c.shortName} ${c.city} ${c.country}`.toLowerCase().includes(recherche.toLowerCase()))
      .filter(c => championnat === "all" || String(c.leagueId) === championnat)
      .filter(c => minJoueurs === "all" || nbJoueurs(c) >= Number(minJoueurs)),
    accesseurs, ordre
  );
  const supprimer = id => { if (window.confirm("Supprimer cet élément ?")) dispatch({ type: "DELETE_CLUB", payload: id }); };

  return <div className="entity-page">
    <EnTetePage titre="Clubs" description="Gérez et consultez toutes les données de vos clubs." lienAjout="/addclub" libelleAjout="Ajouter club"/>
    <BarreOutils
      placeholder="Rechercher club..." recherche={recherche} onRecherche={setRecherche}
      filtres={[
        { valeur: championnat, onChange: setChampionnat, toutLabel: "Tous les championnats", options: leagues.map(l => [l.id, l.name]) },
        { valeur: minJoueurs, onChange: setMinJoueurs, toutLabel: "Nombre de joueurs", options: [["1", "1 joueur ou plus"], ["2", "2 joueurs ou plus"], ["3", "3 joueurs ou plus"]] }
      ]}
      ordre={ordre} onOrdre={setOrdre}
      optionsOrdre={[["name-asc", "Nom (A → Z)"], ["name-desc", "Nom (Z → A)"], ["league-asc", "Championnat"], ["players-desc", "Joueurs (plus)"], ["players-asc", "Joueurs (moins)"]]}
      total={visibles.length} libelleTotal="CLUBS ENREGISTRÉS"
    />
    <div className="entity-grid">
      {visibles.map(c => <CarteClub key={c.id} club={c} leagues={leagues} onSupprimer={supprimer}/>)}
      {visibles.length === 0 && <div className="empty-state wide">Aucun résultat. Essayez une autre recherche ou ajoutez un élément.</div>}
    </div>
  </div>;
}
