import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowUpRight, Pencil } from "lucide-react";
import { drapeau, classeStatut } from "../utils/aides";

export default function CarteChampionnat({ championnat: l, onSupprimer }) {
  return <article className="entity-card">
    <div className="entity-card-top"><span className="entity-id">ID / {String(l.id).padStart(3, "0")}</span><button className="icon-button delete-button" title="Supprimer" onClick={() => onSupprimer(l.id)}><Trash2 size={16}/></button></div>
    <div className="league-card-emblem">{drapeau(l.country)}</div>
    <h3>{l.name}</h3>
    <p>{l.country} · {l.season}</p>
    <div className="entity-card-footer"><span className={`status-pill ${classeStatut(l.status)}`}>{(l.status || "ENREGISTRÉ").toUpperCase()}</span><div className="card-actions"><Link title="Détails" to={`/leagues/${l.id}`}><ArrowUpRight size={17}/></Link><Link title="Modifier" to={`/leagues/${l.id}/edit`}><Pencil size={16}/></Link></div></div>
  </article>;
}
