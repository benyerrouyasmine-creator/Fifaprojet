import React from "react";
import { useSelector } from "react-redux";
import { CalendarDays, Shield, Trophy, Users, ChevronRight, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ClubBadge from "../components/ClubBadge";
import CarteStat from "../components/CarteStat";
import { drapeau, trouver } from "../utils/aides";

export default function Accueil() {
  const { leagues, clubs, players, matches } = useSelector(s => s);
  const aVenir = matches.filter(m => m.status === "À venir").sort((a, b) => new Date(a.date) - new Date(b.date));
  const prochains = aVenir.slice(0, 5);
  return <div className="dashboard-page">
    <section className="hero-banner">
      <div className="hero-content"><div className="eyebrow"><span className="live-dot"/> THE HOME OF FOOTBALL</div>
        <h1>LE FOOTBALL.<br/><em>SANS LIMITES.</em></h1>
        <p>Votre centre de contrôle pour gérer les championnats,<br className="desktop-only"/> les clubs, les joueurs et les grandes rencontres.</p>
        <Link to="/matchs" className="button button-lime">Explorer les matchs <ArrowUpRight size={17}/></Link>
      </div>
      <div className="hero-season"><small>SEASON</small><strong>26<span>/</span>27</strong><div>OFFICIAL MANAGEMENT</div></div>
      <div className="hero-overlay"></div>
    </section>
    <div className="section-heading"><div><div className="eyebrow muted">VUE D'ENSEMBLE</div><h2>Tableau de bord</h2></div><span className="updated-label">DONNÉES DU STORE REDUX</span></div>
    <div className="stats-grid">
      <CarteStat icon={Trophy} label="Championnats" value={leagues.length} detail="Compétitions suivies" tone="lime"/>
      <CarteStat icon={Shield} label="Clubs" value={clubs.length} detail="Clubs enregistrés" tone="blue"/>
      <CarteStat icon={Users} label="Joueurs" value={players.length} detail="Joueurs référencés" tone="purple"/>
      <CarteStat icon={CalendarDays} label="Matchs à venir" value={aVenir.length} detail="Prochaines rencontres" tone="orange"/>
    </div>
    <section className="content-panel">
      <div className="panel-heading"><div><div className="eyebrow muted">CALENDRIER</div><h3>Prochaines rencontres</h3></div><Link className="text-link" to="/matchs">Tous les matchs <ChevronRight size={16}/></Link></div>
      <div className="match-list">
        {prochains.map(match => <div className="match-row" key={match.id}>
          <div className="match-date"><b>{new Date(match.date).toLocaleDateString("fr-FR", { day: "2-digit" })}</b><span>{new Date(match.date).toLocaleDateString("fr-FR", { month: "short" }).toUpperCase()}</span></div>
          <div className="match-team home"><ClubBadge club={trouver(clubs, match.homeClubId)} size="small"/><b>{trouver(clubs, match.homeClubId)?.name || "Équipe"}</b></div>
          <div className="match-vs">VS</div>
          <div className="match-team"><ClubBadge club={trouver(clubs, match.awayClubId)} size="small"/><b>{trouver(clubs, match.awayClubId)?.name || "Équipe"}</b></div>
          <div className="match-meta"><span><MapPin size={13}/>{match.stadium || "Stade à définir"}</span><small>{trouver(leagues, match.leagueId)?.name}</small></div>
          <span className="status-pill upcoming">À VENIR</span>
        </div>)}
        {prochains.length === 0 && <div className="empty-state">Aucun match à venir.</div>}
      </div>
    </section>
    <section className="bottom-grid">
      <div className="content-panel compact-panel"><div className="panel-heading"><div><div className="eyebrow muted">COMPÉTITIONS</div><h3>Championnats actifs</h3></div><Link to="/leagues" className="round-link"><ArrowUpRight size={17}/></Link></div>
        {leagues.slice(0, 3).map((l, i) => <div className="league-mini" key={l.id}><div className={`league-symbol league-${i}`}>{drapeau(l.country)}</div><div><b>{l.name}</b><small>{l.country} · {l.year}</small></div><span className={`status-pill ${l.status === "active" ? "active" : "paused"}`}>{l.status === "active" ? "ACTIVE" : "PAUSE"}</span></div>)}
      </div>
      <div className="quote-panel"><div className="quote-mark">“</div><h3>ONE GAME.<br/><em>ONE PASSION.</em></h3><p>Les grandes histoires du football commencent ici.</p><div className="quote-line"></div><small>FIFA ARENA · 2026/27</small></div>
    </section>
  </div>;
}
