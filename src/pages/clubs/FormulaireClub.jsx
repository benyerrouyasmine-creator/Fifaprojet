import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageFormulaire from "../../components/PageFormulaire";
import ElementIntrouvable from "../../components/ElementIntrouvable";
import { trouver } from "../../utils/aides";

// Utilisé pour "Ajouter un club" (/addclub) et "Modifier" (/clubs/:id/edit).
export default function FormulaireClub({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { clubs, leagues } = useSelector(s => s);
  const existant = edit ? trouver(clubs, id) : null;
  const [form, setForm] = React.useState(existant || {});
  React.useEffect(() => { if (edit && existant) setForm(existant); }, [edit, id]); // eslint-disable-line

  if (edit && !existant) return <ElementIntrouvable retour="/clubs"/>;
  const changer = (cle, valeur) => setForm(ancien => ({ ...ancien, [cle]: valeur }));

  const soumettre = e => {
    e.preventDefault();
    const donnees = { ...form, leagueId: Number(form.leagueId) };
    dispatch({ type: edit ? "UPDATE_CLUB" : "ADD_CLUB", payload: edit ? { ...donnees, id: Number(id) } : donnees });
    navigate("/clubs");
  };
  const texte = (cle, label, requis) => <label className="field"><span>{label}</span><input required={requis} value={form[cle] ?? ""} onChange={e => changer(cle, e.target.value)} placeholder={label}/></label>;

  return <PageFormulaire titreListe="Clubs" retour="/clubs" singulier="club" edition={edit} onSubmit={soumettre}>
    {texte("name", "Nom du club", true)}
    {texte("shortName", "Abréviation")}
    {texte("country", "Pays", true)}
    {texte("city", "Ville")}
    <label className="field"><span>Championnat</span><select required value={form.leagueId ?? ""} onChange={e => changer("leagueId", e.target.value)}><option value="">Sélectionner...</option>{leagues.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
    {texte("color", "Couleur")}
    {texte("logo", "Initiale du logo")}
  </PageFormulaire>;
}
