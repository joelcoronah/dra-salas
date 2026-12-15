/**
 * Datos del sitio en un solo lugar.
 * Todo lo que está entre [CORCHETES] es un placeholder pendiente de contenido real.
 */

export const logo = {
  completo: "/brand/logo-valentina-salas.svg",
  icono: "/brand/logo-valentina-salas-icono.svg",
  png: "/brand/logo-transparente-2000.png",
  og: "/brand/logo-instagram-1080.png",
  alt: "Dra. Valentina Salas Abreu · Medicina Interna · Endocrinología y Metabolismo",
  /** Alt corto para el logo del header (el texto visible es aria-hidden). */
  altCorto: "Dra. Valentina Salas Abreu",  // Proporciones reales de los viewBox de los SVG.
  completoSize: { width: 779, height: 730 },
  iconoSize: { width: 462, height: 525 },
};

export const site = {
  nombre: "Dra. Valentina Salas Abreu",
  /** Variantes con las que la buscan (JSON-LD alternateName). */
  nombresAlternativos: ["Dra. Salas", "Dra. Salas Abreu", "Valentina Salas Abreu", "Dra. Valentina Salas"],
  nombrePila: "Valentina",
  apellidos: "Salas Abreu",
  cargo: "Médica internista y endocrinóloga",
  especialidad: "Medicina Interna · Endocrinología y Metabolismo",
  /** ≤ 60 caracteres. */
  title: "Dra. Valentina Salas Abreu | Endocrinóloga en Valencia",
  /** 140–160 caracteres. */
  description:
    "Dra. Valentina Salas Abreu, endocrinóloga e internista en Valencia, Carabobo. Consulta presencial y online: tiroides, diabetes, obesidad y metabolismo.",
  /** Dominio de producción, sin barra final. */
  url: "https://dra.salasendocrino.com",
  /** Imagen Open Graph 1200x630 (generada con scripts/generate-seo-assets.mjs). */
  ogImage: {
    src: "/og/og-dra-valentina-salas.jpg",
    width: 1200,
    height: 630,
    alt: "Logo de la Dra. Valentina Salas Abreu, Medicina Interna · Endocrinología y Metabolismo, junto a su retrato",
  },
  /** Formato visible. */
  telefono: "0426-4310551",
  /** Formato internacional sin "+" ni espacios (WhatsApp, tel:). */
  telefonoIntl: "584264310551",
  email: "dra.salasinternista@gmail.com",
  instagram: "dra.salasendocrino",
  direccion: "Valencia, Carabobo",
  ciudad: "Valencia",
  estado: "Carabobo",
  horario: "Lunes a viernes, de 8:00 a. m. a 5:00 p. m.",
  /** Formato schema.org para el JSON-LD. */
  horarioSchema: "Mo-Fr 08:00-17:00",
  // TODO [DIRECCIÓN EXACTA / COORDENADAS / CÓDIGO POSTAL]: solo se conoce "Valencia, Carabobo".
  // Cuando existan, añadir aquí (calle, urbanización, consultorio, lat/lng, código postal)
  // y usarlos en el JSON-LD (streetAddress, postalCode, geo) y en el mapa de Contacto.astro.
  anio: "2026",
  /**
   * Otros perfiles oficiales para sameAs del JSON-LD (URLs absolutas). Instagram ya se incluye aparte.
   * TODO [PERFILES]: añadir la ficha de Google Business Profile, Doctoralia y la página de la clínica
   * cuando existan y estén verificadas.
   */
  perfiles: [] as string[],
};

/** Áreas de atención (mismas 7 de src/components/Servicios.astro). Se usan en JSON-LD, FAQ y llms.txt. */
export const areasDeAtencion = [
  "Tiroides",
  "Diabetes",
  "Metabolismo",
  "SOMP (síndrome ovárico metabólico poliendocrino)",
  "Obesidad",
  "Menopausia",
  "Osteoporosis",
];

export const whatsappUrl = `https://wa.me/${site.telefonoIntl}?text=Hola%2C%20quiero%20agendar%20una%20cita`;
export const whatsappOnlineUrl = `https://wa.me/${site.telefonoIntl}?text=Hola%2C%20quiero%20agendar%20una%20consulta%20online`;
export const telUrl = `tel:+${site.telefonoIntl}`;
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const mapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.direccion)}&output=embed`;

export const navLinks = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#servicios", label: "Servicios" },
  { href: "#consulta", label: "Consulta" },
  // Testimonios oculto por ahora: { href: '#testimonios', label: 'Testimonios' },
  { href: "#galeria", label: "Galería" },
  { href: "#preguntas-frecuentes", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];
