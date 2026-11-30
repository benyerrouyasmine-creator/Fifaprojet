import React from "react";
import { useDispatch, useSelector } from "react-redux";
import EnTetePage from "../../components/EnTetePage";
import BarreOutils from "../../components/BarreOutils";
import CarteMatch from "../../components/CarteMatch";
import { trierPar, nomClub } from "../../utils/aides";

const accesseurs = { date: m => new Date(m.date).getTime() || 0, status: m => m.status };

export default function ListeMatchs() {
  const { matches, clubs, leagues } = useSelector(s => s);
  const dispatch = useDispatch();
  const [recherche, setRecherche] = React.useState("");
  const [statut, setStatut] = React.useState("all");
  const [championnat, setChampionnat] = React.useState("all");
  const [ordre, setOrdre] = React.useState("date-asc");

  const visibles = trierPar(
    matches
      .filter(m => `${nomClub(clubs, m.homeClubId)} ${nomClub(clubs, m.awayClubId)} ${m.stadium || ""}`.toLowerCase().includes(recherche.toLowerCase()))
      .filter(m => statut === "all" || m.status === statut)
      .filter(m => championnat === "all" || String(m.leagueId) === championnat),
    accesseurs, ordre
  );
  const supprimer = id => { if (window.confirm("Supprimer cet élément ?")) dispatch({ type: "DELETE_MATCH", payload: id }); };

  return <div className="entity-page">
    <EnTetePage titre="Matchs" description="Gérez et consultez toutes les données de vos matchs." lienAjout="/addMatch" libelleAjout="Ajouter match"/>
    <BarreOutils
      placeholder="Rechercher match..." recherche={recherche} onRecherche={setRecherche}
      filtres={[
        { valeur: statut, onChange: setStatut, toutLabel: "Tous les statuts", options: [["À venir", "À venir"], ["En cours", "En cours"], ["Terminé", "Terminé"]] },
        { valeur: championnat, onChange: setChampionnat, toutLabel: "Tous les championnats", options: leagues.map(l => [l.id, l.name]) }
      ]}
      ordre={ordre} onOrdre={setOrdre}
      optionsOrdre={[["date-asc", "Date (plus proche)"], ["date-desc", "Date (plus récente)"], ["status-asc", "Statut"]]}
      total={visibles.length} libelleTotal="RENCONTRES PROGRAMMÉES"
    />
    <div className="entity-grid">
      {visibles.map(m => <CarteMatch key={m.id} match={m} clubs={clubs} onSupprimer={supprimer}/>)}
      {visibles.length === 0 && <div className="empty-state wide">Aucun résultat. Essayez une autre recherche ou ajoutez un élément.</div>}
    </div>
  </div>;
}
