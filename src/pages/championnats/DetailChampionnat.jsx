import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { CalendarDays, Shield } from "lucide-react";
import PageDetail, { Info } from "../../components/PageDetail";
import CarteStat from "../../components/CarteStat";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { drapeau, statsChampionnat, trouver } from "../../utils/aides";

export default function DetailChampionnat() {
  const { id } = useParams();
  const state = useSelector(s => s);
  const ligue = trouver(state.leagues, id);
  if (!ligue) return <ElementIntrouvable retour="/leagues"/>;
  const stats = statsChampionnat(ligue.id, state);

  return <PageDetail titreListe="Championnats" retour="/leagues" singulier="championnat" titre={ligue.name} lienModifier={`/leagues/${ligue.id}/edit`}>
    <div className="stats-grid" style={{ marginBottom: 24 }}>
      <CarteStat icon={CalendarDays} label="Matchs" value={stats.matchs} detail="Matchs du championnat" tone="orange"/>
      <CarteStat icon={Shield} label="Clubs" value={stats.clubs} detail="Clubs participants" tone="blue"/>
    </div>
    <div className="detail-grid">
      <Info label="Nom du championnat">{ligue.name}</Info>
      <Info label="Pays">{drapeau(ligue.country)} {ligue.country}</Info>
      <Info label="Saison (nom)">{ligue.season}</Info>
      <Info label="Saison (année)">{ligue.year}</Info>
      <Info label="Statut">{ligue.status === "active" ? "Actif" : "Suspendu"}</Info>
    </div>
  </PageDetail>;
}
