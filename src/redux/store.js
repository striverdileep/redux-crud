import redux from "redux"
import { Reducer } from "./Reducer";

const createStore=redux.createStore;
export const store=createStore(Reducer);

