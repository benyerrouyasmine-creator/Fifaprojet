// Fonctions utilitaires partagées par toutes les pages.

export const drapeau = pays =>
  pays === "Maroc" ? "🇲🇦" : pays === "Espagne" ? "🇪🇸" : pays === "Italie" ? "🇮🇹" : "🏴";

export const trouver = (liste, id) => liste.find(x => x.id === Number(id));

export const nomClub = (clubs, id) => trouver(clubs, id)?.name || "—";
export const nomChampionnat = (leagues, id) => trouver(leagues, id)?.name || "—";

export const classeStatut = statut =>
  statut === "À venir" || statut === "active" ? "active" : statut === "Terminé" ? "finished" : "paused";

export const formaterDate = date => (date ? new Date(date).toLocaleString("fr-FR") : "—");

// Tri générique : ordre = "cle-asc" | "cle-desc", accesseurs = { cle: item => valeur }
export function trierPar(liste, accesseurs, ordre) {
  const [cle, sens] = ordre.split("-");
  const lire = accesseurs[cle] || (() => 0);
  const copie = [...liste].sort((a, b) => {
    const x = lire(a), y = lire(b);
    if (typeof x === "number" && typeof y === "number") return x - y;
    return String(x ?? "").localeCompare(String(y ?? ""), "fr");
  });
  return sens === "desc" ? copie.reverse() : copie;
}

// ----- Statistiques calculées depuis le store -----

export const matchsTermines = matches => matches.filter(m => m.status === "Terminé");

export function statsChampionnat(leagueId, { clubs, matches }) {
  return {
    matchs: matches.filter(m => m.leagueId === leagueId).length,
    clubs: clubs.filter(c => c.leagueId === leagueId).length
  };
}

export function statsClub(clubId, { players, matches }) {
  const joues = matchsTermines(matches).filter(m => m.homeClubId === clubId || m.awayClubId === clubId);
  const gagnes = joues.filter(m =>
    (m.homeClubId === clubId && m.homeScore > m.awayScore) ||
    (m.awayClubId === clubId && m.awayScore > m.homeScore)
  );
  return {
    joueurs: players.filter(p => p.clubId === clubId).length,
    joues: joues.length,
    gagnes: gagnes.length
  };
}

export function statsJoueur(joueur, { matches }) {
  const joues = matchsTermines(matches).filter(m => m.homeClubId === joueur.clubId || m.awayClubId === joueur.clubId);
  const buts = matches.reduce(
    (total, m) =>
      total +
      (m.homeScorers || []).filter(id => id === joueur.id).length +
      (m.awayScorers || []).filter(id => id === joueur.id).length,
    0
  );
  return { joues: joues.length, buts };
}

// Retourne le club gagnant, "Match nul", ou null si le match n'est pas terminé.
export function gagnantMatch(match, clubs) {
  if (match.status !== "Terminé") return null;
  if (match.homeScore === match.awayScore) return "Match nul";
  return nomClub(clubs, match.homeScore > match.awayScore ? match.homeClubId : match.awayClubId);
}

// Un match "À venir" a toujours une durée, un score et des buteurs à zéro.
export const scoreAffiche = (match, cote) =>
  match.status === "À venir" ? 0 : (cote === "home" ? match.homeScore : match.awayScore) ?? 0;
export const dureeAffichee = match => (match.status === "À venir" ? 0 : match.duration ?? 0);
