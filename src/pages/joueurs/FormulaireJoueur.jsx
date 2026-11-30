import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageFormulaire from "../../components/PageFormulaire";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { trouver } from "../../utils/aides";

// Utilisé pour "Ajouter un joueur" (/addplayer) et "Modifier" (/players/:id/edit).
export default function FormulaireJoueur({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { players, clubs } = useSelector(s => s);
  const existant = edit ? trouver(players, id) : null;
  const [form, setForm] = React.useState(existant || {});
  React.useEffect(() => { if (edit && existant) setForm(existant); }, [edit, id]); // eslint-disable-line

  if (edit && !existant) return <ElementIntrouvable retour="/players"/>;
  const changer = (cle, valeur) => setForm(ancien => ({ ...ancien, [cle]: valeur }));

  const soumettre = e => {
    e.preventDefault();
    const donnees = { ...form, clubId: Number(form.clubId), age: Number(form.age), number: Number(form.number) };
    dispatch({ type: edit ? "UPDATE_PLAYER" : "ADD_PLAYER", payload: edit ? { ...donnees, id: Number(id) } : donnees });
    navigate("/players");
  };

  return <PageFormulaire titreListe="Joueurs" retour="/players" singulier="joueur" edition={edit} onSubmit={soumettre}>
    <label className="field"><span>Nom complet</span><input required value={form.name ?? ""} onChange={e => changer("name", e.target.value)} placeholder="Nom complet"/></label>
    <label className="field"><span>Pays</span><input required value={form.country ?? ""} onChange={e => changer("country", e.target.value)} placeholder="Pays"/></label>
    <label className="field"><span>Âge</span><input type="number" min="14" max="50" required value={form.age ?? ""} onChange={e => changer("age", e.target.value)} placeholder="Âge"/></label>
    <label className="field"><span>Poste</span><select required value={form.position ?? ""} onChange={e => changer("position", e.target.value)}><option value="">Sélectionner...</option>{["Gardien", "Défenseur", "Milieu", "Attaquant"].map(x => <option key={x} value={x}>{x}</option>)}</select></label>
    <label className="field"><span>Numéro</span><input type="number" min="1" max="99" required value={form.number ?? ""} onChange={e => changer("number", e.target.value)} placeholder="Numéro"/></label>
    <label className="field"><span>Club</span><select required value={form.clubId ?? ""} onChange={e => changer("clubId", e.target.value)}><option value="">Sélectionner...</option>{clubs.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label className="field"><span>Photo (URL)</span><input value={form.photo ?? ""} onChange={e => changer("photo", e.target.value)} placeholder="https://..."/></label>
  </PageFormulaire>;
}
