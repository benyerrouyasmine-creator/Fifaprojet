import { initialPlayers } from "../data";
import { creerListeReducer } from "./listeReducer";

export const playerReducer = creerListeReducer("PLAYER", initialPlayers);
