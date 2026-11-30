import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import PageDetail, { Info } from "../../components/PageDetail";
import ClubBadge from "../../components/ClubBadge";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { trouver, nomClub, formaterDate, gagnantMatch, scoreAffiche, dureeAffichee, drapeau } from "../../utils/aides";

export default function DetailMatch() {
  const { id } = useParams();
  const { matches, clubs, leagues, players } = useSelector(s => s);
  const match = trouver(matches, id);
  if (!match) return <ElementIntrouvable retour="/matchs"/>;

  const championnat = trouver(leagues, match.leagueId);
  const domicile = trouver(clubs, match.homeClubId);
  const exterieur = trouver(clubs, match.awayClubId);
  const gagnant = gagnantMatch(match, clubs);
  // Un match "À venir" n'a ni score ni buteurs (tout est à 0).
  const buteurs = liste => match.status === "À venir" ? [] : [...new Set(liste || [])].map(pid => {
    const joueur = trouver(players, pid);
    const nb = liste.filter(x => x === pid).length;
    return joueur ? `${joueur.name}${nb > 1 ? ` (${nb})` : ""}` : null;
  }).filter(Boolean);
  const texteButeurs = liste => buteurs(liste).join(", ") || "—";

  return <PageDetail titreListe="Matchs" retour="/matchs" singulier="match" titre={`${nomClub(clubs, match.homeClubId)} vs ${nomClub(clubs, match.awayClubId)}`} lienModifier={`/matchs/${match.id}/edit`}>
    <div className="detail-grid">
      <Info label="Club gagnant">{gagnant || "—"}</Info>
      <Info label="Championnat">{championnat?.name || "—"}</Info>
      <Info label="Pays">{championnat ? `${drapeau(championnat.country)} ${championnat.country}` : "—"}</Info>
      <Info label="Date du match">{formaterDate(match.date)}</Info>
      <Info label="Durée (minutes)">{dureeAffichee(match)}</Info>
      <Info label="Statut">{match.status}</Info>
      <Info label="Stade">{match.stadium || "Stade à définir"}</Info>
    </div>
    <div className="eyebrow muted" style={{ margin: "8px 0 4px" }}>CLUB À DOMICILE</div>
    <div className="detail-grid">
      <Info label="Club">{domicile?.name || "—"}</Info>
      <Info label="Score">{scoreAffiche(match, "home")}</Info>
      <Info label="Joueurs marqueurs">{texteButeurs(match.homeScorers)}</Info>
    </div>
    <div className="eyebrow muted" style={{ margin: "8px 0 4px" }}>CLUB À L'EXTÉRIEUR</div>
    <div className="detail-grid">
      <Info label="Club">{exterieur?.name || "—"}</Info>
      <Info label="Score">{scoreAffiche(match, "away")}</Info>
      <Info label="Joueurs marqueurs">{texteButeurs(match.awayScorers)}</Info>
    </div>
  </PageDetail>;
}
