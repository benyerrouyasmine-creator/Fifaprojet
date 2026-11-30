import React from "react";
import { ArrowUpRight } from "lucide-react";

// Carte de statistique (même rendu que sur la page d'accueil).
export default function CarteStat({ icon: Icon, label, value, detail, tone }) {
  return <div className="stat-card">
    <div className={`stat-icon ${tone}`}><Icon size={20}/></div>
    <div className="stat-info"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
    <ArrowUpRight className="stat-arrow" size={17}/>
  </div>;
}
