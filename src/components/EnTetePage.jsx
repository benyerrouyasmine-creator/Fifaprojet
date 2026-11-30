import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

// En-tête des pages "liste" : titre, description et bouton d'ajout.
export default function EnTetePage({ titre, description, lienAjout, libelleAjout }) {
  return <div className="page-title-row">
    <div>
      <div className="eyebrow muted">GESTION / {titre.toUpperCase()}</div>
      <h1>{titre}</h1>
      <p>{description}</p>
    </div>
    <Link to={lienAjout} className="button button-lime"><Plus size={17}/> {libelleAjout}</Link>
  </div>;
}
