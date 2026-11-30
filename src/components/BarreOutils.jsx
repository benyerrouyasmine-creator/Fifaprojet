import React from "react";
import { Search, Filter, ArrowDownUp } from "lucide-react";

// Barre de recherche + filtres + tri + compteur.
// filtres : [{ valeur, onChange, options: [[valeur, libellé]], toutLabel }]
export default function BarreOutils({ placeholder, recherche, onRecherche, filtres = [], ordre, onOrdre, optionsOrdre = [], total, libelleTotal }) {
  return <div className="entity-toolbar">
    <div className="search-box"><Search size={17}/><input value={recherche} onChange={e => onRecherche(e.target.value)} placeholder={placeholder}/></div>
    {filtres.map((f, i) => <div className="filter-box" key={i}><Filter size={16}/>
      <select value={f.valeur} onChange={e => f.onChange(e.target.value)}>
        <option value="all">{f.toutLabel || "Tous les éléments"}</option>
        {f.options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>)}
    <div className="filter-box"><ArrowDownUp size={16}/>
      <select value={ordre} onChange={e => onOrdre(e.target.value)}>
        {optionsOrdre.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
    <div className="count-box"><b>{total}</b><span>{libelleTotal}</span></div>
  </div>;
}
