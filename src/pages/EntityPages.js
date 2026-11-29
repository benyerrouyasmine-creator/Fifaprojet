import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Search, ArrowUpRight, Pencil, Trash2, ArrowLeft, Save, Filter } from "lucide-react";
import ClubBadge from "../components/ClubBadge";

const config = {
  leagues: { title: "Championnats", singular: "championnat", key: "leagues", add: "/addLeague", prefix: "/leagues", fields: [["name","Nom du championnat"],["country","Pays"],["season","Saison"],["year","Année"],["status","Statut"]] },
  clubs: { title: "Clubs", singular: "club", key: "clubs", add: "/addclub", prefix: "/clubs", fields: [["name","Nom du club"],["shortName","Abréviation"],["country","Pays"],["city","Ville"],["leagueId","Championnat"],["color","Couleur"],["logo","Initiale du logo"]] },
  players: { title: "Joueurs", singular: "joueur", key: "players", add: "/addplayer", prefix: "/players", fields: [["name","Nom complet"],["country","Pays"],["age","Âge"],["position","Poste"],["number","Numéro"],["clubId","Club"]] },
  matchs: { title: "Matchs", singular: "match", key: "matches", add: "/addMatch", prefix: "/matchs", fields: [["leagueId","Championnat"],["homeClubId","Club à domicile"],["awayClubId","Club à l'extérieur"],["date","Date et heure"],["stadium","Stade"],["status","Statut"],["homeScore","Score domicile"],["awayScore","Score extérieur"]] }
};

function labelFor(field, value, state) {
  if (field === "leagueId") return state.leagues.find(x => x.id === Number(value))?.name || "—";
  if (field === "clubId" || field === "homeClubId" || field === "awayClubId") return state.clubs.find(x => x.id === Number(value))?.name || "—";
  return value ?? "—";
}
function dispatchType(key, action) {
  const names = { leagues: "LEAGUE", clubs: "CLUB", players: "PLAYER", matches: "MATCH" };
  return `${action}_${names[key]}`;
}

export function EntityList({ type }) {
  const cfg = config[type], state = useSelector(s => s), items = state[cfg.key];
  const [query,setQuery] = React.useState(""), [filter,setFilter] = React.useState("all");
  const dispatch = useDispatch();
  const filtered = items.filter(item => JSON.stringify(item).toLowerCase().includes(query.toLowerCase()))
    .filter(item => filter === "all" || (type === "clubs" ? String(item.leagueId) === filter : type === "matchs" ? item.status === filter : type === "leagues" ? item.status === filter : item.position === filter));
  const remove = id => { if (window.confirm("Supprimer cet élément ?")) dispatch({type: dispatchType(cfg.key,"DELETE"),payload:id}); };
  const countLabel = type === "matchs" ? "RENCONTRES PROGRAMMÉES" : `${cfg.title.toUpperCase()} ENREGISTRÉS`;
  return <div className="entity-page">
    <div className="page-title-row"><div><div className="eyebrow muted">GESTION / {cfg.title.toUpperCase()}</div><h1>{cfg.title}</h1><p>Gérez et consultez toutes les données de vos {cfg.title.toLowerCase()}.</p></div><Link to={cfg.add} className="button button-lime"><Plus size={17}/> Ajouter {cfg.singular}</Link></div>
    <div className="entity-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Rechercher ${cfg.singular}...`}/></div><div className="filter-box"><Filter size={16}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">Tous les éléments</option>{type==="matchs" ? <><option>À venir</option><option>Terminé</option></> : type==="leagues" ? <><option value="active">Actif</option><option value="suspendu">Suspendu</option></> : type==="clubs" ? state.leagues.map(l=><option key={l.id} value={l.id}>{l.name}</option>) : type==="players" ? ["Attaquant","Milieu","Défenseur","Gardien"].map(x=><option key={x}>{x}</option>) : null}</select></div><div className="count-box"><b>{filtered.length}</b><span>{countLabel}</span></div></div>
    <div className="entity-grid">
      {filtered.map(item => <article className="entity-card" key={item.id}>
        <div className="entity-card-top"><span className="entity-id">ID / {String(item.id).padStart(3,"0")}</span><button className="icon-button delete-button" title="Supprimer" onClick={()=>remove(item.id)}><Trash2 size={16}/></button></div>
        {type === "clubs" ? <ClubBadge club={item} size="large"/> : type === "players" ? <div className="player-avatar">{item.name.split(" ").map(x=>x[0]).slice(0,2).join("")}</div> : type === "matchs" ? <div className="match-card-emblem">VS</div> : <div className="league-card-emblem">{item.country==="Maroc"?"🇲🇦":item.country==="Espagne"?"🇪🇸":item.country==="Italie"?"🇮🇹":"🏴"}</div>}
        <h3>{type === "matchs" ? `${labelFor("homeClubId",item.homeClubId,state)} vs ${labelFor("awayClubId",item.awayClubId,state)}` : item.name}</h3>
        <p>{type==="leagues" ? `${item.country} · ${item.season}` : type==="clubs" ? `${item.city || item.country} · ${labelFor("leagueId",item.leagueId,state)}` : type==="players" ? `${item.position} · #${item.number || "—"} · ${labelFor("clubId",item.clubId,state)}` : `${new Date(item.date).toLocaleString("fr-FR")} · ${item.stadium || "Stade à définir"}`}</p>
        <div className="entity-card-footer"><span className={`status-pill ${(item.status==="À venir" || item.status==="active")?"active":item.status==="Terminé"?"finished":"paused"}`}>{(item.status || "ENREGISTRÉ").toUpperCase()}</span><div className="card-actions"><Link title="Détails" to={`${cfg.prefix}/${item.id}`}><ArrowUpRight size={17}/></Link><Link title="Modifier" to={`${cfg.prefix}/${item.id}/edit`}><Pencil size={16}/></Link></div></div>
      </article>)}
      {filtered.length===0 && <div className="empty-state wide">Aucun résultat. Essayez une autre recherche ou ajoutez un élément.</div>}
    </div>
  </div>;
}

export function EntityForm({ type, edit=false }) {
  const cfg=config[type], {id}=useParams(), navigate=useNavigate(), dispatch=useDispatch(), state=useSelector(s=>s);
  const existing=edit ? state[cfg.key].find(x=>x.id===Number(id)) : null;
  const [form,setForm]=React.useState(existing || (type==="matchs" ? {status:"À venir",duration:0} : {}));
  React.useEffect(()=>{ if(edit && existing) setForm(existing); },[edit,id]); 
  if(edit && !existing) return <div className="empty-state">Élément introuvable. <Link to={cfg.prefix}>Retour</Link></div>;
  const change=(key,value)=>setForm(old=>({...old,[key]:value}));
  const submit=e=>{e.preventDefault(); const payload={...form}; if(type==="clubs") payload.leagueId=Number(payload.leagueId); if(type==="players"){payload.clubId=Number(payload.clubId);payload.age=Number(payload.age);payload.number=Number(payload.number);} if(type==="matchs"){["leagueId","homeClubId","awayClubId","homeScore","awayScore"].forEach(k=>{if(payload[k]!=="" && payload[k]!=null) payload[k]=Number(payload[k]);});} dispatch({type:dispatchType(cfg.key,edit?"UPDATE":"ADD"),payload:edit?{...payload,id:Number(id)}:payload}); navigate(cfg.prefix); };
  const optionsFor=key=> key==="leagueId" ? state.leagues.map(x=>[x.id,x.name]) : key==="clubId" || key==="homeClubId" || key==="awayClubId" ? state.clubs.filter(c=>key==="clubId" || !form.leagueId || c.leagueId===Number(form.leagueId)).map(x=>[x.id,x.name]) : [];
  const isSelect=["leagueId","clubId","homeClubId","awayClubId","status","position"].includes("");
  return <div className="form-page"><Link to={cfg.prefix} className="back-link"><ArrowLeft size={16}/> Retour aux {cfg.title.toLowerCase()}</Link><div className="page-title-row"><div><div className="eyebrow muted">GESTION / {cfg.title.toUpperCase()}</div><h1>{edit?"Modifier":"Ajouter"} {cfg.singular}</h1><p>Complétez les informations ci-dessous.</p></div></div>
    <form className="form-panel" onSubmit={submit}><div className="form-grid">
      {cfg.fields.filter(([key])=>!(type==="matchs" && !edit && ["homeScore","awayScore"].includes(key))).map(([key,label])=>{
        const selectKeys=["leagueId","clubId","homeClubId","awayClubId","status","position"];
        const choices=key==="status" ? (type==="matchs"?[["À venir","À venir"],["En cours","En cours"],["Terminé","Terminé"]]:[["active","Actif"],["suspendu","Suspendu"]]) : key==="position" ? ["Gardien","Défenseur","Milieu","Attaquant"].map(x=>[x,x]) : optionsFor(key);
        const typeInput=key==="date"?"datetime-local":["year","age","number","homeScore","awayScore","duration"].includes(key)?"number":"text";
        return <label className="field" key={key}><span>{label}</span>{selectKeys.includes(key) ? <select required={!["status"].includes(key)} value={form[key]??""} onChange={e=>change(key,e.target.value)}><option value="">Sélectionner...</option>{choices.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select> : <input required={["name","country","date"].includes(key)} type={typeInput} value={form[key]??""} onChange={e=>change(key,e.target.value)} placeholder={label}/>}</label>;
      })}
    </div><div className="form-actions"><button type="button" className="button button-ghost" onClick={()=>navigate(cfg.prefix)}>Annuler</button><button className="button button-lime" type="submit"><Save size={17}/> {edit?"Enregistrer les modifications":"Créer"}</button></div></form>
  </div>;
}

export function EntityDetail({type}) {
  const cfg=config[type],{id}=useParams(),state=useSelector(s=>s),item=state[cfg.key].find(x=>x.id===Number(id));
  if(!item) return <div className="empty-state">Élément introuvable. <Link to={cfg.prefix}>Retour</Link></div>;
  return <div className="form-page"><Link to={cfg.prefix} className="back-link"><ArrowLeft size={16}/> Retour aux {cfg.title.toLowerCase()}</Link><div className="detail-panel"><div className="eyebrow muted">FICHE DÉTAILLÉE / {cfg.singular.toUpperCase()}</div><h1>{item.name || `${labelFor("homeClubId",item.homeClubId,state)} vs ${labelFor("awayClubId",item.awayClubId,state)}`}</h1><div className="detail-grid">{cfg.fields.map(([key,label])=><div className="detail-field" key={key}><small>{label}</small><b>{labelFor(key,item[key],state)}</b></div>)}</div><Link className="button button-lime" to={`${cfg.prefix}/${item.id}/edit`}><Pencil size={16}/> Modifier</Link></div></div>;
}
