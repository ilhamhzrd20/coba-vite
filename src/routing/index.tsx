import { Route, Routes } from "react-router";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import HomePage from "../pages/Home";
import WhoAmIPage from "../pages/System/WhoAmI";
import NotFoundPage from "../pages/System/NotFound";
import Layout from "../layout";

const MainRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="who-am-i" element={<WhoAmIPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default MainRoutes;
