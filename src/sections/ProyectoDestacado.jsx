import { proyectos, titulares } from "../content/copy";
import { TituloSeccion } from "../components/TituloSeccion";
import { Boton } from "../components/Boton";

/** Tarjeta de un proyecto: foto, año y sector, titular y los dos enlaces. */
function TarjetaProyecto({ p }) {
  return (
    <article className="project-grid">
      {p.captura && (
        <img
          className="project-photo"
          src={p.captura.src}
          alt={p.captura.alt}
          width={p.captura.ancho}
          height={p.captura.alto}
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="project-copy">
        <p className="eyebrow">
          {p.caso.anio} / {p.categoria}
        </p>
        <h3>
          {p.titularTarjeta} <span className="title-accent">{p.cliente}</span>
        </h3>
        <p>{p.descripcion}</p>
        <div className="button-row">
          <Boton href={p.url} externo>
            {p.textoEnlace}
          </Boton>
          <Boton href={p.urlCaso} variante="fantasma" flecha>
            {p.enlaceCaso}
          </Boton>
        </div>
      </div>
    </article>
  );
}

export function ProyectoDestacado() {
  return (
    <section id="proyecto" className="section project-section">
      <div className="contenedor">
        <TituloSeccion
          eyebrow={titulares.proyecto.eyebrow}
          enfasis={titulares.proyecto.enfasis}
        >
          {titulares.proyecto.titulo}
        </TituloSeccion>
        <div className="project-list">
          {proyectos.map((p) => (
            <TarjetaProyecto key={p.urlCaso} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default ProyectoDestacado;
