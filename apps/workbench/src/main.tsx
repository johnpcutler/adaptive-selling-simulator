import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@adaptive-selling/shared-ui/src/styles.css";
import "./workbench.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
