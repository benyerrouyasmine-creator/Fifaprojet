import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

// Gabarit commun des pages d'ajout / modification.
export default function PageFormulaire({ titreListe, retour, singulier, edition, onSubmit, erreur, children }) {
  const navigate = useNavigate();
  return <div className="form-page">
    <Link to={retour} className="back-link"><ArrowLeft size={16}/> Retour aux {titreListe.toLowerCase()}</Link>
    <div className="page-title-row"><div>
      <div className="eyebrow muted">GESTION / {titreListe.toUpperCase()}</div>
      <h1>{edition ? "Modifier" : "Ajouter"} {singulier}</h1>
      <p>Complétez les informations ci-dessous.</p>
    </div></div>
    <form className="form-panel" onSubmit={onSubmit}>
      <div className="form-grid">{children}</div>
      {erreur && <div className="form-error" style={{ marginTop: 14 }}>{erreur}</div>}
      <div className="form-actions">
        <button type="button" className="button button-ghost" onClick={() => navigate(retour)}>Annuler</button>
        <button className="button button-lime" type="submit"><Save size={17}/> {edition ? "Enregistrer les modifications" : "Créer"}</button>
      </div>
    </form>
  </div>;
}
