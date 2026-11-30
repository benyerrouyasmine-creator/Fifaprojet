import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Users, CalendarDays, Trophy } from "lucide-react";
import PageDetail, { Info } from "../../components/PageDetail";
import CarteStat from "../../components/CarteStat";
import CarteJoueur from "../../components/CarteJoueur";
import ClubBadge from "../../components/ClubBadge";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { statsClub, trouver, nomChampionnat } from "../../utils/aides";

export default function DetailClub() {
  const { id } = useParams();
  const state = useSelector(s => s);
  const club = trouver(state.clubs, id);
  if (!club) return <ElementIntrouvable retour="/clubs"/>;
  const stats = statsClub(club.id, state);
  const effectif = state.players.filter(p => p.clubId === club.id);

  return <PageDetail titreListe="Clubs" retour="/clubs" singulier="club" titre={club.name} lienModifier={`/clubs/${club.id}/edit`}>
    <div className="stats-grid" style={{ marginBottom: 24 }}>
      <CarteStat icon={Users} label="Joueurs" value={stats.joueurs} detail="Effectif du club" tone="purple"/>
      <CarteStat icon={CalendarDays} label="Matchs joués" value={stats.joues} detail="Matchs terminés" tone="orange"/>
      <CarteStat icon={Trophy} label="Matchs gagnés" value={stats.gagnes} detail="Victoires" tone="lime"/>
    </div>
    <div style={{ marginBottom: 20 }}><ClubBadge club={club} size="large"/></div>
    <div className="detail-grid">
      <Info label="Nom du club">{club.name}</Info>
      <Info label="Abréviation">{club.shortName || "—"}</Info>
      <Info label="Pays">{club.country}</Info>
      <Info label="Ville">{club.city || "—"}</Info>
      <Info label="Championnat">{nomChampionnat(state.leagues, club.leagueId)}</Info>
    </div>
    <div className="eyebrow muted" style={{ margin: "8px 0 14px" }}>JOUEURS DU CLUB</div>
    <div className="entity-grid" style={{ marginBottom: 24 }}>
      {effectif.map(p => <CarteJoueur key={p.id} joueur={p} clubs={state.clubs}/>)}
      {effectif.length === 0 && <div className="empty-state wide">Aucun joueur dans ce club.</div>}
    </div>
  </PageDetail>;
}
