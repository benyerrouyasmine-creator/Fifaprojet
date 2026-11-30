import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowUpRight, Pencil } from "lucide-react";
import { nomClub, classeStatut } from "../utils/aides";

export const initiales = nom => nom.split(" ").map(x => x[0]).slice(0, 2).join("");

// onSupprimer est optionnel (absent dans la liste des joueurs d'un club).
export default function CarteJoueur({ joueur: p, clubs, onSupprimer }) {
  return <article className="entity-card">
    <div className="entity-card-top"><span className="entity-id">ID / {String(p.id).padStart(3, "0")}</span>{onSupprimer && <button className="icon-button delete-button" title="Supprimer" onClick={() => onSupprimer(p.id)}><Trash2 size={16}/></button>}</div>
    {p.photo ? <img className="player-avatar" src={p.photo} alt={p.name} style={{ objectFit: "cover" }}/> : <div className="player-avatar">{initiales(p.name)}</div>}
    <h3>{p.name}</h3>
    <p>{p.position} · #{p.number || "—"} · {nomClub(clubs, p.clubId)}</p>
    <div className="entity-card-footer"><span className={`status-pill ${classeStatut(p.status)}`}>{(p.status || "ENREGISTRÉ").toUpperCase()}</span><div className="card-actions"><Link title="Détails" to={`/players/${p.id}`}><ArrowUpRight size={17}/></Link><Link title="Modifier" to={`/players/${p.id}/edit`}><Pencil size={16}/></Link></div></div>
  </article>;
}
