import { Navigate, Outlet, useLocation } from "react-router";
import { isLoggedIn } from "../services/auth";

export default function PublicRoute() {
  const location = useLocation();
  if (location.pathname.includes("who-am-i")) return <Outlet />;

  if (isLoggedIn()) return <Navigate to="/" replace />;

  return <Outlet />;
}
