import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageFormulaire from "../../components/PageFormulaire";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { trouver } from "../../utils/aides";

const compter = (liste = []) => liste.reduce((acc, id) => ({ ...acc, [id]: (acc[id] || 0) + 1 }), {});
const aplatir = buts => Object.entries(buts).flatMap(([id, n]) => Array(Number(n) || 0).fill(Number(id)));
const total = buts => Object.values(buts).reduce((s, n) => s + (Number(n) || 0), 0);

// Utilisé pour "Ajouter un match" (/addMatch) et "Modifier" (/matchs/:id/edit).
// En modification : score, buteurs, durée et statut sont disponibles.
export default function FormulaireMatch({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { matches, leagues, clubs, players } = useSelector(s => s);
  const existant = edit ? trouver(matches, id) : null;
  const [form, setForm] = React.useState(existant || { status: "À venir", duration: 0 });
  const [butsDom, setButsDom] = React.useState(compter(existant?.homeScorers));
  const [butsExt, setButsExt] = React.useState(compter(existant?.awayScorers));
  const [erreur, setErreur] = React.useState("");
  React.useEffect(() => {
    if (edit && existant) { setForm(existant); setButsDom(compter(existant.homeScorers)); setButsExt(compter(existant.awayScorers)); }
  }, [edit, id]); // eslint-disable-line

  if (edit && !existant) return <ElementIntrouvable retour="/matchs"/>;
  const changer = (cle, valeur) => setForm(ancien => ({ ...ancien, [cle]: valeur }));
  // Les clubs proposés sont ceux du championnat choisi.
  const clubsDuChampionnat = clubs.filter(c => !form.leagueId || c.leagueId === Number(form.leagueId));
  const joueursDe = clubId => players.filter(p => p.clubId === Number(clubId));

  const soumettre = e => {
    e.preventDefault();
    if (Number(form.homeClubId) === Number(form.awayClubId)) { setErreur("Les deux clubs doivent être différents."); return; }
    const aVenir = form.status === "À venir";
    if (edit && !aVenir) {
      if (total(butsDom) > Number(form.homeScore || 0) || total(butsExt) > Number(form.awayScore || 0)) {
        setErreur("Le nombre de buts des joueurs dépasse le score du club."); return;
      }
    }
    const donnees = {
      ...form,
      leagueId: Number(form.leagueId), homeClubId: Number(form.homeClubId), awayClubId: Number(form.awayClubId),
      homeScore: aVenir ? null : Number(form.homeScore || 0),
      awayScore: aVenir ? null : Number(form.awayScore || 0),
      duration: aVenir ? 0 : Number(form.duration || 0),
      homeScorers: aVenir ? [] : aplatir(butsDom),
      awayScorers: aVenir ? [] : aplatir(butsExt)
    };
    dispatch({ type: edit ? "UPDATE_MATCH" : "ADD_MATCH", payload: edit ? { ...donnees, id: Number(id) } : donnees });
    navigate("/matchs");
  };

  const ligneButeurs = (joueur, buts, setButs) => <label className="field" key={joueur.id}>
    <span>Buts de {joueur.name}</span>
    <input type="number" min="0" value={buts[joueur.id] ?? 0} onChange={e => setButs(ancien => ({ ...ancien, [joueur.id]: e.target.value }))}/>
  </label>;

  return <PageFormulaire titreListe="Matchs" retour="/matchs" singulier="match" edition={edit} onSubmit={soumettre} erreur={erreur}>
    <label className="field"><span>Championnat</span><select required value={form.leagueId ?? ""} onChange={e => setForm(f => ({ ...f, leagueId: e.target.value, homeClubId: "", awayClubId: "" }))}><option value="">Sélectionner...</option>{leagues.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
    <label className="field"><span>Statut</span><select value={form.status ?? "À venir"} onChange={e => changer("status", e.target.value)}><option value="À venir">À venir</option><option value="En cours">En cours</option><option value="Terminé">Terminé</option></select></label>
    <label className="field"><span>Club à domicile</span><select required value={form.homeClubId ?? ""} onChange={e => changer("homeClubId", e.target.value)}><option value="">Sélectionner...</option>{clubsDuChampionnat.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label className="field"><span>Club à l'extérieur</span><select required value={form.awayClubId ?? ""} onChange={e => changer("awayClubId", e.target.value)}><option value="">Sélectionner...</option>{clubsDuChampionnat.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label className="field"><span>Date et heure</span><input required type="datetime-local" value={form.date ?? ""} onChange={e => changer("date", e.target.value)}/></label>
    <label className="field"><span>Stade</span><input value={form.stadium ?? ""} onChange={e => changer("stadium", e.target.value)} placeholder="Stade"/></label>
    {edit && <>
      <label className="field"><span>Score domicile</span><input type="number" min="0" value={form.homeScore ?? ""} onChange={e => changer("homeScore", e.target.value)} placeholder="Score domicile"/></label>
      <label className="field"><span>Score extérieur</span><input type="number" min="0" value={form.awayScore ?? ""} onChange={e => changer("awayScore", e.target.value)} placeholder="Score extérieur"/></label>
      <label className="field"><span>Durée jouée (minutes)</span><input type="number" min="0" max="130" value={form.duration ?? 0} onChange={e => changer("duration", e.target.value)} placeholder="Durée en minutes"/></label>
      {joueursDe(form.homeClubId).map(j => ligneButeurs(j, butsDom, setButsDom))}
      {joueursDe(form.awayClubId).map(j => ligneButeurs(j, butsExt, setButsExt))}
    </>}
  </PageFormulaire>;
}
