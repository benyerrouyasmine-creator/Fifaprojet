import React from "react";
import { Link } from "react-router-dom";

export default function ElementIntrouvable({ retour }) {
  return <div className="empty-state">Élément introuvable. <Link to={retour}>Retour</Link></div>;
}
