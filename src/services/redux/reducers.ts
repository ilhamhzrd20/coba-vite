import { combineReducers } from "@reduxjs/toolkit";
import { baseApi } from "../api/baseApi";

const rootReducers = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
});

export type appReducerType = ReturnType<typeof rootReducers>;

export default rootReducers;
