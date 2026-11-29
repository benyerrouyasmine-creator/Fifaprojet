import { combineReducers } from "redux";
import { initialLeagues, initialClubs, initialPlayers, initialMatches } from "./data";

const makeReducer = (key, initial) => (state = initial, action) => {
  switch (action.type) {
    case `ADD_${key}`:
      return [...state, { ...action.payload, id: Date.now() }];
    case `UPDATE_${key}`:
      return state.map(item => item.id === Number(action.payload.id) ? { ...item, ...action.payload } : item);
    case `DELETE_${key}`:
      return state.filter(item => item.id !== Number(action.payload));
    default:
      return state;
  }
};

const authInitial = { isAuthenticated: false, user: null, users: [{ nom: "Admin", prenom: "Arena", username: "admin", email: "admin@fifaarena.com", password: "admin123" }] };
function authReducer(state = authInitial, action) {
  switch (action.type) {
    case "REGISTER":
      return { ...state, users: [...state.users, action.payload] };
    case "LOGIN": {
      const found = state.users.find(u => u.username === action.payload.username && u.password === action.payload.password);
      return found ? { ...state, isAuthenticated: true, user: found } : state;
    }
    case "LOGOUT":
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}

export const rootReducer = combineReducers({
  leagues: makeReducer("LEAGUE", initialLeagues),
  clubs: makeReducer("CLUB", initialClubs),
  players: makeReducer("PLAYER", initialPlayers),
  matches: makeReducer("MATCH", initialMatches),
  auth: authReducer
});
