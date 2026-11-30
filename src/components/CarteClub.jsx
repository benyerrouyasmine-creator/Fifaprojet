import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowUpRight, Pencil } from "lucide-react";
import ClubBadge from "./ClubBadge";
import { nomChampionnat, classeStatut } from "../utils/aides";

export default function CarteClub({ club: c, leagues, onSupprimer }) {
  return <article className="entity-card">
    <div className="entity-card-top"><span className="entity-id">ID / {String(c.id).padStart(3, "0")}</span><button className="icon-button delete-button" title="Supprimer" onClick={() => onSupprimer(c.id)}><Trash2 size={16}/></button></div>
    <ClubBadge club={c} size="large"/>
    <h3>{c.name}</h3>
    <p>{c.city || c.country} · {nomChampionnat(leagues, c.leagueId)}</p>
    <div className="entity-card-footer"><span className={`status-pill ${classeStatut(c.status)}`}>{(c.status || "ENREGISTRÉ").toUpperCase()}</span><div className="card-actions"><Link title="Détails" to={`/clubs/${c.id}`}><ArrowUpRight size={17}/></Link><Link title="Modifier" to={`/clubs/${c.id}/edit`}><Pencil size={16}/></Link></div></div>
  </article>;
}
