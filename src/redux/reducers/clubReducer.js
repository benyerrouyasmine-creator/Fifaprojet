import { initialClubs } from "../data";
import { creerListeReducer } from "./listeReducer";

export const clubReducer = creerListeReducer("CLUB", initialClubs);
