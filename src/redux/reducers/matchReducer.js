import { initialMatches } from "../data";
import { creerListeReducer } from "./listeReducer";

export const matchReducer = creerListeReducer("MATCH", initialMatches);
