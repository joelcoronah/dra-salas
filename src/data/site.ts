/**
 * Datos del sitio en un solo lugar.
 * Todo lo que está entre [CORCHETES] es un placeholder pendiente de contenido real.
 */

export const logo = {
  completo: '/brand/logo-valentina-salas.svg',
  icono: '/brand/logo-valentina-salas-icono.svg',
  png: '/brand/logo-transparente-2000.png',
  og: '/brand/logo-instagram-1080.png',
  alt: 'Dra. Valentina Salas · Medicina Interna · Endocrinología y Metabolismo',
  // Proporciones reales de los viewBox de los SVG.
  completoSize: { width: 779, height: 730 },
  iconoSize: { width: 462, height: 525 },
};

export const site = {
  nombre: 'Dra. Valentina Salas',
  especialidad: 'Medicina Interna · Endocrinología y Metabolismo',
  title: 'Dra. Valentina Salas | Endocrinología y Medicina Interna',
  description:
    'Dra. Valentina Salas, médica internista y endocrinóloga en Valencia, Carabobo. Consulta presencial y online para tiroides, diabetes, metabolismo, SOMP y obesidad.',
  url: '[URL]',
  /** Formato visible. */
  telefono: '0426-4310551',
  /** Formato internacional sin "+" ni espacios (WhatsApp, tel:). */
  telefonoIntl: '584264310551',
  email: 'dra.salasinternista@gmail.com',
  instagram: 'dra.salasinternista_endocrino',
  direccion: 'Valencia, Carabobo',
  ciudad: 'Valencia',
  estado: 'Carabobo',
  horario: '[HORARIO]',
  anio: '2026',
};

export const whatsappUrl = `https://wa.me/${site.telefonoIntl}?text=Hola%2C%20quiero%20agendar%20una%20cita`;
export const whatsappOnlineUrl = `https://wa.me/${site.telefonoIntl}?text=Hola%2C%20quiero%20agendar%20una%20consulta%20online`;
export const telUrl = `tel:+${site.telefonoIntl}`;
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const mapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.direccion)}&output=embed`;

export const navLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#consulta', label: 'Consulta' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#contacto', label: 'Contacto' },
];
