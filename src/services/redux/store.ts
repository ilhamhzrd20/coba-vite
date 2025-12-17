import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "../api/baseApi";
import rootReducers from "./reducers";

const MainStore = configureStore({
  reducer: rootReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export default MainStore;
