import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import OrganismLoginForm from "./latihan/organisms/OrganismLoginForm.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <OrganismLoginForm />
  </StrictMode>,
);