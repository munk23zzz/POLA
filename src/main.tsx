import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { App } from "./app/App";
import { Boundary } from "./app/errors/AppErrorBoundary";
import { AppProviders } from "./app/providers/AppProviders";
import "./shared/styles/index.css";
const Router = location.protocol === "file:" ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Boundary>
      <Router>
        <AppProviders>
          <App />
        </AppProviders>
      </Router>
    </Boundary>
  </React.StrictMode>,
);
