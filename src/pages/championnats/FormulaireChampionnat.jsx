import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageFormulaire from "../../components/PageFormulaire";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { trouver } from "../../utils/aides";

// Utilisé pour "Ajouter un championnat" (/addLeague) et "Modifier" (/leagues/:id/edit).
export default function FormulaireChampionnat({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const leagues = useSelector(s => s.leagues);
  const existant = edit ? trouver(leagues, id) : null;
  const [form, setForm] = React.useState(existant || { status: "active" });
  React.useEffect(() => { if (edit && existant) setForm(existant); }, [edit, id]); // eslint-disable-line

  if (edit && !existant) return <ElementIntrouvable retour="/leagues"/>;
  const changer = (cle, valeur) => setForm(ancien => ({ ...ancien, [cle]: valeur }));

  const soumettre = e => {
    e.preventDefault();
    const donnees = { ...form, year: Number(form.year) };
    dispatch({ type: edit ? "UPDATE_LEAGUE" : "ADD_LEAGUE", payload: edit ? { ...donnees, id: Number(id) } : donnees });
    navigate("/leagues");
  };

  return <PageFormulaire titreListe="Championnats" retour="/leagues" singulier="championnat" edition={edit} onSubmit={soumettre}>
    <label className="field"><span>Nom du championnat</span><input required value={form.name ?? ""} onChange={e => changer("name", e.target.value)} placeholder="Nom du championnat"/></label>
    <label className="field"><span>Pays</span><input required value={form.country ?? ""} onChange={e => changer("country", e.target.value)} placeholder="Pays"/></label>
    <label className="field"><span>Saison</span><input value={form.season ?? ""} onChange={e => changer("season", e.target.value)} placeholder="Saison"/></label>
    <label className="field"><span>Année</span><input type="number" value={form.year ?? ""} onChange={e => changer("year", e.target.value)} placeholder="Année"/></label>
    <label className="field"><span>Statut</span><select value={form.status ?? ""} onChange={e => changer("status", e.target.value)}><option value="active">Actif</option><option value="suspendu">Suspendu</option></select></label>
  </PageFormulaire>;
}
