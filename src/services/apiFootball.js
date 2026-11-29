const API_BASE = "https://v3.football.api-sports.io";

export async function apiFootballRequest(endpoint, params = {}) {
  const apiKey = process.env.REACT_APP_API_FOOTBALL_KEY;
  if (!apiKey) throw new Error("Clé API manquante. Ajoutez REACT_APP_API_FOOTBALL_KEY dans le fichier .env.");
  const url = new URL(`${API_BASE}/${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  });
  const response = await fetch(url.toString(), { method: "GET", headers: { "x-apisports-key": apiKey } });
  if (!response.ok) throw new Error(`Erreur API (${response.status}). Vérifiez la clé et votre accès.`);
  const data = await response.json();
  if (data.errors && Object.keys(data.errors).length) throw new Error(JSON.stringify(data.errors));
  return data;
}

export const getApiStatus = () => apiFootballRequest("status");
export const getTeams = (league, season) => apiFootballRequest("teams", { league, season });
export const getLeagues = (country, season) => apiFootballRequest("leagues", { country, season });
export const getFixtures = (date) => apiFootballRequest("fixtures", { date, timezone: "Africa/Casablanca" });
