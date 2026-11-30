import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";

// Gabarit commun des pages de détail.
export default function PageDetail({ titreListe, retour, singulier, titre, lienModifier, children }) {
  return <div className="form-page">
    <Link to={retour} className="back-link"><ArrowLeft size={16}/> Retour aux {titreListe.toLowerCase()}</Link>
    <div className="detail-panel">
      <div className="eyebrow muted">FICHE DÉTAILLÉE / {singulier.toUpperCase()}</div>
      <h1>{titre}</h1>
      {children}
      <Link className="button button-lime" to={lienModifier}><Pencil size={16}/> Modifier</Link>
    </div>
  </div>;
}

export const Info = ({ label, children }) => <div className="detail-field"><small>{label}</small><b>{children}</b></div>;
