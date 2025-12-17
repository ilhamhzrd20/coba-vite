import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import type MainStore from "./store";
import type { appReducerType } from "./reducers";

export type AppDispatch = typeof MainStore.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<appReducerType> = useSelector;
