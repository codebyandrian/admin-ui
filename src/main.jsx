import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx"; 
import OrganismLoginPanel from "./latihan/organisms/OrganismLoginPanel.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <OrganismLoginPanel />
  </StrictMode>,
);