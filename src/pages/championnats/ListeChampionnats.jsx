import React from "react";
import { useDispatch, useSelector } from "react-redux";
import EnTetePage from "../../components/EnTetePage";
import BarreOutils from "../../components/BarreOutils";
import CarteChampionnat from "../../components/CarteChampionnat";
import { trierPar } from "../../utils/aides";

const accesseurs = { name: l => l.name, country: l => l.country, year: l => l.year };

export default function ListeChampionnats() {
  const leagues = useSelector(s => s.leagues);
  const dispatch = useDispatch();
  const [recherche, setRecherche] = React.useState("");
  const [statut, setStatut] = React.useState("all");
  const [ordre, setOrdre] = React.useState("name-asc");

  const visibles = trierPar(
    leagues
      .filter(l => `${l.name} ${l.country} ${l.season}`.toLowerCase().includes(recherche.toLowerCase()))
      .filter(l => statut === "all" || l.status === statut),
    accesseurs, ordre
  );
  const supprimer = id => { if (window.confirm("Supprimer cet élément ?")) dispatch({ type: "DELETE_LEAGUE", payload: id }); };

  return <div className="entity-page">
    <EnTetePage titre="Championnats" description="Gérez et consultez toutes les données de vos championnats." lienAjout="/addLeague" libelleAjout="Ajouter championnat"/>
    <BarreOutils
      placeholder="Rechercher championnat..." recherche={recherche} onRecherche={setRecherche}
      filtres={[{ valeur: statut, onChange: setStatut, options: [["active", "Actif"], ["suspendu", "Suspendu"]] }]}
      ordre={ordre} onOrdre={setOrdre}
      optionsOrdre={[["name-asc", "Nom (A → Z)"], ["name-desc", "Nom (Z → A)"], ["country-asc", "Pays (A → Z)"], ["year-desc", "Année (récente)"], ["year-asc", "Année (ancienne)"]]}
      total={visibles.length} libelleTotal="CHAMPIONNATS ENREGISTRÉS"
    />
    <div className="entity-grid">
      {visibles.map(l => <CarteChampionnat key={l.id} championnat={l} onSupprimer={supprimer}/>)}
      {visibles.length === 0 && <div className="empty-state wide">Aucun résultat. Essayez une autre recherche ou ajoutez un élément.</div>}
    </div>
  </div>;
}
