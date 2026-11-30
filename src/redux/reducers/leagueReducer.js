import { initialLeagues } from "../data";
import { creerListeReducer } from "./listeReducer";

// Transforme la réponse de l'API en objets championnat.
// Seuls les championnats dont le nom n'existe pas encore sont ajoutés.
const depuisApi = (state, action) => {
  const brut = Array.isArray(action.payload) ? action.payload : action.payload?.data || action.payload?.leagues || [];
  if (!Array.isArray(brut)) return state;
  let id = state.reduce((max, x) => Math.max(max, x.id), 0);
  const nouveaux = brut
    .map(l => ({ name: l.name || l.league_name || l.title, country: l.country || l.country_name || "—", season: l.season || l.name, year: Number(l.year) || 2026 }))
    .filter(l => l.name && !state.some(x => x.name.toLowerCase() === String(l.name).toLowerCase()))
    .map(l => ({ ...l, id: ++id, status: "active" }));
  return [...state, ...nouveaux];
};

export const leagueReducer = creerListeReducer("LEAGUE", initialLeagues, { LEAGUES_API_LOADED: depuisApi });
