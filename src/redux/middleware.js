export const loggerMiddleware = store => next => action => {
  console.groupCollapsed(`[FIFA ARENA] ${action.type}`);
  console.log("Previous state:", store.getState());
  console.log("Action:", action);
  const result = next(action);
  console.log("Next state:", store.getState());
  console.groupEnd();
  return result;
};

// Exemple de thunk asynchrone : permet de charger les championnats.
export const loadLeagues = () => async dispatch => {
  try {
    const response = await fetch("https://worldcup26.ir/get/soccer/leagues");
    if (!response.ok) throw new Error("Impossible de charger les championnats");
    const data = await response.json();
    // Les données de démonstration restent disponibles si l'API change de format.
    dispatch({ type: "LEAGUES_API_LOADED", payload: data });
  } catch (error) {
    console.warn("API indisponible, données locales conservées :", error.message);
  }
};
