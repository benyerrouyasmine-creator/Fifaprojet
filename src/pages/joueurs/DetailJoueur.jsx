import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { CalendarDays, Trophy } from "lucide-react";
import PageDetail, { Info } from "../../components/PageDetail";
import CarteStat from "../../components/CarteStat";
import { initiales } from "../../components/CarteJoueur";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { statsJoueur, trouver, nomClub } from "../../utils/aides";

export default function DetailJoueur() {
  const { id } = useParams();
  const state = useSelector(s => s);
  const joueur = trouver(state.players, id);
  if (!joueur) return <ElementIntrouvable retour="/players"/>;
  const stats = statsJoueur(joueur, state);

  return <PageDetail titreListe="Joueurs" retour="/players" singulier="joueur" titre={joueur.name} lienModifier={`/players/${joueur.id}/edit`}>
    <div className="stats-grid" style={{ marginBottom: 24 }}>
      <CarteStat icon={CalendarDays} label="Matchs joués" value={stats.joues} detail="Matchs terminés du club" tone="orange"/>
      <CarteStat icon={Trophy} label="Buts" value={stats.buts} detail="Buts marqués" tone="lime"/>
    </div>
    {joueur.photo ? <img className="player-avatar" src={joueur.photo} alt={joueur.name} style={{ objectFit: "cover", margin: "0 0 20px" }}/> : <div className="player-avatar" style={{ margin: "0 0 20px" }}>{initiales(joueur.name)}</div>}
    <div className="detail-grid">
      <Info label="Nom du joueur">{joueur.name}</Info>
      <Info label="Pays d'origine">{joueur.country || "—"}</Info>
      <Info label="Club">{nomClub(state.clubs, joueur.clubId)}</Info>
      <Info label="Poste">{joueur.position}</Info>
      <Info label="Numéro du joueur">{joueur.number || "—"}</Info>
      <Info label="Âge">{joueur.age}</Info>
    </div>
  </PageDetail>;
}
