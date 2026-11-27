// Fuente unica de verdad de la identidad (research.md R-009).
// Cuatro consumidores: seccion de Contacto, Aviso Legal, Politica de Privacidad y
// JSON-LD de SEO. El domicilio se copia literalmente de constitution.md: aqui se
// escribe una vez y aparece identico en los cuatro sitios.

export const identity = {
  nombreComercial: 'JdDLabs',
  razonSocial: 'Juan de Dios Pérez Moreno',
  nif: '50627812M',
  domicilio: 'Calle Francisco Salto 29, 1 Rute (Córdoba)',
  localidad: 'Rute',
  provincia: 'Córdoba',
  pais: 'España',
  email: 'hola@jddlabs.dev',
  dominio: 'jddlabs.dev',
  // Linea de JdDLabs con WhatsApp Business (propietario, 2026-11-26). `telefono` es la
  // forma que se lee en pantalla; `telefonoE164` la que usan tel: y wa.me. Ningun
  // componente escribe el numero a mano: todos lo leen de aqui.
  telefono: '+34 603 23 43 01',
  telefonoE164: '+34603234301',
  // Mensaje ya escrito al abrir WhatsApp, literal del propietario.
  mensajeWhatsApp: 'Hola Juande, vengo desde jddlabs.dev',
};

// Formas listas para usar en href, derivadas de los valores canonicos de arriba para
// que no exista una segunda copia del numero ni del correo.

export const enlaces = {
  email: `mailto:${identity.email}`,
  telefono: `tel:${identity.telefonoE164}`,
  // wa.me quiere el numero sin "+" ni espacios.
  whatsapp: `https://wa.me/${identity.telefonoE164.replace(/\D/g, '')}?text=${encodeURIComponent(identity.mensajeWhatsApp)}`,
  sitio: `https://${identity.dominio}`,
  linkedin: 'https://www.linkedin.com/company/jddlabs/',
  // Cuenta que el propietario abre el 2026-09-25 (dato suyo, 2026-09-24).
  instagram: 'https://www.instagram.com/jddlabs/',
  github: 'https://github.com/ElTitoJuande',
};

// Redes, en el orden en que se pintan en Contacto y en el pie (mismo aria-label en los
// dos sitios).
export const redes = [
  { nombre: 'Instagram', icono: 'instagram', href: enlaces.instagram },
  { nombre: 'LinkedIn', icono: 'linkedin', href: enlaces.linkedin },
  { nombre: 'GitHub', icono: 'github', href: enlaces.github },
];

// Claves sin las cuales el Aviso Legal incumple el articulo 10 de la LSSI.
const CLAVES_OBLIGATORIAS = ['razonSocial', 'nif', 'domicilio'];

/**
 * Salvaguarda del principio V (data-model.md §2). Se invoca desde vite.config.js en
 * buildStart, de modo que un Aviso Legal incompleto rompe el build en lugar de
 * publicarse. No desbloquea nada: existe para impedir una regresion silenciosa.
 */
export function verificarIdentidad(datos = identity) {
  const faltantes = CLAVES_OBLIGATORIAS.filter(
    (clave) => typeof datos[clave] !== 'string' || datos[clave].trim() === ''
  );

  if (faltantes.length > 0) {
    throw new Error(
      `identity.js: faltan datos obligatorios del Aviso Legal (LSSI art. 10): ${faltantes.join(', ')}. ` +
        'El build se detiene a proposito: publicar un Aviso Legal incompleto incumple la ley ' +
        'y el principio V de la constitucion.'
    );
  }

  return datos;
}

verificarIdentidad();
