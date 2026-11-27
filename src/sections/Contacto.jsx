import { ContactFlow } from "../components/ContactFlow";
import { contacto, titulares, whatsapp } from "../content/copy";
import { identity, enlaces, redes } from "../content/identity";
import { TituloSeccion } from "../components/TituloSeccion";
import { ContactForm } from "../components/ContactForm";
import { Icon, IconoWhatsApp, IconoMarca } from "../components/Icon";

export function Contacto() {
  return (
    <section id="contacto" className="section contact-section">
      <div className="contenedor contact-grid">
        <ContactFlow />
        <div className="contact-copy">
          <TituloSeccion
            eyebrow={titulares.contacto.eyebrow}
            enfasis={titulares.contacto.enfasis}
          >
            {contacto.titular}
          </TituloSeccion>
          <p className="contact-intro">{contacto.invitacion}</p>
          <div className="contact-email">
            <p className="eyebrow">Email</p>
            <a href={enlaces.email}>
              <span className="email-icon">
                <Icon name="mail" />
              </span>
              {identity.email}
            </a>
          </div>
          <div className="contact-email contact-phone">
            <p className="eyebrow">{whatsapp.contacto}</p>
            <a
              href={enlaces.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp (se abre en otra pestaña)"
            >
              <span className="email-icon">
                <IconoWhatsApp className="icon" />
              </span>
              {whatsapp.enlace}
            </a>
            <a
              className="contact-call"
              href={enlaces.telefono}
                          >
              <Icon name="phone" />
              {whatsapp.llamar}
            </a>
          </div>
          <ul className="contact-social" aria-label="Redes sociales">
            {redes.map((r) => (
              <li key={r.nombre}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${r.nombre} de JdDLabs (se abre en otra pestaña)`}
                >
                  <IconoMarca nombre={r.icono} />
                  {r.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
export default Contacto;
