// Actions autorisées même si l'utilisateur n'est pas connecté.
const actionsPubliques = ["LOGIN", "REGISTER", "LOGOUT", "LEAGUES_API_LOADED"];

// Middleware créé manuellement :
// 1. affiche chaque action et l'état avant/après dans la console ;
// 2. vérifie que l'utilisateur est connecté, sinon redirige vers /login.
export const loggerMiddleware = store => next => action => {
  const estPublique = typeof action.type !== "string" || action.type.startsWith("@@") || actionsPubliques.includes(action.type);
  if (!estPublique && !store.getState().auth.isAuthenticated) {
    console.warn(`[FIFA ARENA] Action ${action.type} bloquée : utilisateur non connecté.`);
    if (window.location.pathname !== "/login") window.location.assign("/login");
    return undefined;
  }
  console.groupCollapsed(`[FIFA ARENA] ${action.type}`);
  console.log("État précédent :", store.getState());
  console.log("Action :", action);
  const resultat = next(action);
  console.log("État suivant :", store.getState());
  console.groupEnd();
  return resultat;
};
