import { StrictMode } from "react";
import { mount } from "../components/mount";
import "../styles/index.css";
import { CasoEstudio } from "../components/CasoEstudio";
import { proyectos } from "../content/copy";

export function CasoClinica() {
  return <CasoEstudio p={proyectos[1]} />;
}
if (!import.meta.env.SSR) mount(
  <StrictMode>
    <CasoClinica />
  </StrictMode>,
);
