import { IconoWhatsApp } from "./Icon";
import { useEffect, useState } from "react";
import { enlaces } from "../content/identity";
import { whatsapp } from "../content/copy";

// Zonas donde el botón flotante sobra o estorba: el hero y el pie ya llevan su enlace a WhatsApp,
// y en Contacto taparía el botón de enviar del formulario. Mientras cualquiera de ellas
// asome en pantalla, el botón se esconde.
const ZONAS = "#inicio, .case-opening, #contacto, footer";

/** Botón de WhatsApp fijo abajo a la derecha. Solo en móvil (lo limita el CSS). */
export function WhatsAppFlotante() {
  // Nace oculto: el HTML prerenderizado no lo pinta encima del hero antes de hidratar.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const zonas = [...document.querySelectorAll(ZONAS)];
    if (!zonas.length || !("IntersectionObserver" in window)) return undefined;
    const enPantalla = new Set();
    const observer = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) enPantalla.add(e.target);
        else enPantalla.delete(e.target);
      }
      setVisible(enPantalla.size === 0);
    });
    zonas.forEach((z) => observer.observe(z));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className="whatsapp-flotante"
      data-visible={visible}
      href={enlaces.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${whatsapp.flotante} (se abre en otra pestaña)`}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
    >
      <IconoWhatsApp />
    </a>
  );
}
export default WhatsAppFlotante;
