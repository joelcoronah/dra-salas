/**
 * Datos del sitio en un solo lugar.
 * Todo lo que está entre [CORCHETES] es un placeholder pendiente de contenido real.
 */

/** Cambiar a true cuando los archivos del logo estén en public/brand/. */
export const LOGO_DISPONIBLE = false;

export const logo = {
  completo: '/brand/logo-valentina-salas.svg',
  icono: '/brand/logo-valentina-salas-icono.svg',
  png: '/brand/logo-transparente-2000.png',
  og: '/brand/logo-instagram-1080.png',
  alt: 'Dra. Valentina Salas · Medicina Interna · Endocrinología y Metabolismo',
  // Ajustar a la proporción real del viewBox del SVG cuando llegue el archivo.
  width: 240,
  height: 72,
};

export const site = {
  nombre: 'Dra. Valentina Salas',
  especialidad: 'Medicina Interna · Endocrinología y Metabolismo',
  title: 'Dra. Valentina Salas | Endocrinología y Medicina Interna',
  description:
    'Dra. Valentina Salas, médica internista y endocrinóloga. Consulta presencial y online para tiroides, diabetes, metabolismo, SOP y obesidad.',
  url: '[URL]',
  telefono: '[TELÉFONO]',
  email: '[EMAIL]',
  direccion: '[DIRECCIÓN]',
  horario: '[HORARIO]',
  anio: '[AÑO]',
};

export const whatsappUrl = `https://wa.me/58${site.telefono}?text=Hola%2C%20quiero%20agendar%20una%20cita`;
export const telUrl = `tel:${site.telefono}`;
export const mapsUrl = `https://www.google.com/maps?q=${site.direccion}&output=embed`;

export const navLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#consulta', label: 'Consulta' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#contacto', label: 'Contacto' },
];
