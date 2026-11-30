import React from "react";
import { useDispatch, useSelector } from "react-redux";
import EnTetePage from "../../components/EnTetePage";
import BarreOutils from "../../components/BarreOutils";
import CarteJoueur from "../../components/CarteJoueur";
import { trierPar, nomClub } from "../../utils/aides";

export default function ListeJoueurs() {
  const { players, clubs } = useSelector(s => s);
  const dispatch = useDispatch();
  const [recherche, setRecherche] = React.useState("");
  const [poste, setPoste] = React.useState("all");
  const [ordre, setOrdre] = React.useState("name-asc");

  const accesseurs = { name: p => p.name, age: p => p.age, number: p => p.number || 0, club: p => nomClub(clubs, p.clubId) };
  const visibles = trierPar(
    players
      .filter(p => `${p.name} ${p.country} ${p.position} ${nomClub(clubs, p.clubId)}`.toLowerCase().includes(recherche.toLowerCase()))
      .filter(p => poste === "all" || p.position === poste),
    accesseurs, ordre
  );
  const supprimer = id => { if (window.confirm("Supprimer cet élément ?")) dispatch({ type: "DELETE_PLAYER", payload: id }); };

  return <div className="entity-page">
    <EnTetePage titre="Joueurs" description="Gérez et consultez toutes les données de vos joueurs." lienAjout="/addplayer" libelleAjout="Ajouter joueur"/>
    <BarreOutils
      placeholder="Rechercher joueur..." recherche={recherche} onRecherche={setRecherche}
      filtres={[{ valeur: poste, onChange: setPoste, toutLabel: "Tous les postes", options: ["Attaquant", "Milieu", "Défenseur", "Gardien"].map(x => [x, x]) }]}
      ordre={ordre} onOrdre={setOrdre}
      optionsOrdre={[["name-asc", "Nom (A → Z)"], ["name-desc", "Nom (Z → A)"], ["age-asc", "Âge (croissant)"], ["age-desc", "Âge (décroissant)"], ["number-asc", "Numéro"], ["club-asc", "Club"]]}
      total={visibles.length} libelleTotal="JOUEURS ENREGISTRÉS"
    />
    <div className="entity-grid">
      {visibles.map(p => <CarteJoueur key={p.id} joueur={p} clubs={clubs} onSupprimer={supprimer}/>)}
      {visibles.length === 0 && <div className="empty-state wide">Aucun résultat. Essayez une autre recherche ou ajoutez un élément.</div>}
    </div>
  </div>;
}
