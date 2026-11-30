import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowUpRight, Pencil } from "lucide-react";
import { nomClub, classeStatut, formaterDate } from "../utils/aides";

export default function CarteMatch({ match: m, clubs, onSupprimer }) {
  return <article className="entity-card">
    <div className="entity-card-top"><span className="entity-id">ID / {String(m.id).padStart(3, "0")}</span><button className="icon-button delete-button" title="Supprimer" onClick={() => onSupprimer(m.id)}><Trash2 size={16}/></button></div>
    <div className="match-card-emblem">VS</div>
    <h3>{nomClub(clubs, m.homeClubId)} vs {nomClub(clubs, m.awayClubId)}</h3>
    <p>{formaterDate(m.date)} · {m.stadium || "Stade à définir"}</p>
    {m.status === "Terminé" && <p style={{ marginTop: 6, fontWeight: 700, fontSize: 13, color: "var(--lime)" }}>{m.homeScore} - {m.awayScore}</p>}
    <div className="entity-card-footer"><span className={`status-pill ${classeStatut(m.status)}`}>{(m.status || "ENREGISTRÉ").toUpperCase()}</span><div className="card-actions"><Link title="Détails" to={`/matchs/${m.id}`}><ArrowUpRight size={17}/></Link><Link title="Modifier" to={`/matchs/${m.id}/edit`}><Pencil size={16}/></Link></div></div>
  </article>;
}
