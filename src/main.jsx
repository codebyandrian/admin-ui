import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import MoleculeFormField from "./latihan/molecules/MoleculeFormField.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MoleculeFormField />
  </StrictMode>,
);