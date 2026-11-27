import { StrictMode } from "react";
import { mount } from "../components/mount";
import "../styles/index.css";
import { CasoEstudio } from "../components/CasoEstudio";
import { proyectos } from "../content/copy";

export function CasoCristaleria() {
  return <CasoEstudio p={proyectos[0]} />;
}
if (!import.meta.env.SSR) mount(
  <StrictMode>
    <CasoCristaleria />
  </StrictMode>,
);
