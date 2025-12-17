import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./assets/index.css";
import ErrorBoundary from "./services/error/ErrorBoundary.tsx";
import MainRoutes from "./routing/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <MainRoutes />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>
);
