import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { rootReducer } from "./reducers";
import { loggerMiddleware } from "./loggerMiddleware";

export const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));
