// Thunk asynchrone : charge les championnats depuis l'API.
export const loadLeagues = () => async dispatch => {
  try {
    const response = await fetch("https://worldcup26.ir/get/soccer/leagues");
    if (!response.ok) throw new Error("Impossible de charger les championnats");
    const data = await response.json();
    dispatch({ type: "LEAGUES_API_LOADED", payload: data });
  } catch (error) {
    // Les données locales restent disponibles si l'API est indisponible.
    console.warn("API indisponible, données locales conservées :", error.message);
  }
};
