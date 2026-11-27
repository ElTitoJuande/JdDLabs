import { Breadcrumbs } from "./Breadcrumbs";
import { Header } from "./Header";
import { WhatsAppFlotante } from "./WhatsAppFlotante";
import { Footer } from "./Footer";
import { Boton } from "./Boton";
import { Eyebrow } from "./Eyebrow";
import { TituloSeccion } from "./TituloSeccion";
import { Icon } from "./Icon";

/** Pagina de caso de estudio. `p` es una entrada de `proyectos` (copy.js). */
export function CasoEstudio({ p }) {
  const caso = p.caso;
  const datos = [
    ["Cliente", caso.cliente],
    ["Sector", caso.industria],
    ["Año", caso.anio],
    ["Duración", caso.duracion],
    ["Servicios", caso.servicios],
    ["Mi papel", caso.rol],
  ].filter(([, valor]) => valor);
  const imagen = caso.imagenHero ?? p.captura;
  const [tituloA, tituloB] = p.tituloCaso;
  const t = caso.titulos;

  return (
    <>
      <Header base="/" currentSection="proyecto" />
      <main id="contenido" className="case-study" data-inert-target>
        <section className="case-opening">
          <div className="contenedor">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Proyectos", href: "/#proyecto" },
                { label: caso.cliente },
              ]}
            />
            <div className="case-showcase">
              <div className="case-introduction">
                <Eyebrow>Caso de estudio · {caso.anio}</Eyebrow>
                <h1>
                  {tituloA}<span className="title-accent">{tituloB}</span>
                </h1>
                <p className="case-lead">{caso.presentacion}</p>
                <Boton href={p.url} externo>
                  {p.textoEnlace}
                </Boton>
              </div>
              {imagen && (
                <figure className="case-cover">
                  <img
                    src={imagen.src}
                    alt={imagen.alt}
                    width={imagen.ancho}
                    height={imagen.alto}
                    fetchpriority="high"
                    decoding="async"
                  />
                  <figcaption>
                    <span>{p.pieFoto[0]}</span>
                    <span>{p.pieFoto[1]}</span>
                  </figcaption>
                </figure>
              )}
            </div>
            <div className="case-brief">
              <div className="case-brief-intro">
                <Eyebrow>Ficha del proyecto</Eyebrow>
                <h2>
                  El proyecto,
                  <br />
                  de un vistazo.
                </h2>
                <p>{p.contexto}</p>
              </div>
              <dl className="case-facts">
                {datos.map(([label, value]) => (
                  <div
                    key={label}
                    className={
                      label === "Año" || label === "Duración"
                        ? "case-fact-short"
                        : ""
                    }
                  >
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section className="case-challenge">
          <div className="contenedor case-editorial">
            <TituloSeccion eyebrow="01 / El reto" enfasis={t.reto[1]}>
              {t.reto[0]}
            </TituloSeccion>
            <div className="case-prose">
              <p>{caso.reto}</p>
              <div className="case-objective">
                <span className="eyebrow">El objetivo</span>
                <p>{caso.objetivo}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="case-solution">
          <div className="contenedor">
            <div className="case-editorial">
              <TituloSeccion eyebrow="02 / La solución" enfasis={t.solucion[1]}>
                {t.solucion[0]}
              </TituloSeccion>
              <p className="case-prose">{caso.solucion}</p>
            </div>
            <div className="case-decisions">
              {caso.decisiones.map((item) => (
                <article key={item.titulo}>
                  <span className="case-decision-icon">
                    <Icon name={item.icono} />
                  </span>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="case-details">
          <div className="contenedor case-editorial">
            <TituloSeccion eyebrow="03 / Los detalles" enfasis={t.detalles[1]}>
              {t.detalles[0]}
            </TituloSeccion>
            <ul className="case-highlights">
              {caso.highlights.map((text, i) => (
                <li key={text}>
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="case-technology">
          <div className="contenedor case-editorial">
            <TituloSeccion eyebrow="04 / Desarrollo" enfasis={t.desarrollo[1]}>
              {t.desarrollo[0]}
            </TituloSeccion>
            <div className="case-prose">
              <p>{caso.desarrollo}</p>
              <ul className="case-stack">
                {p.tecnologias.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
      <WhatsAppFlotante />
    </>
  );
}
