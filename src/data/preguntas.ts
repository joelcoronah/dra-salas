/**
 * Preguntas frecuentes. Una sola fuente para la sección visible (PreguntasFrecuentes.astro),
 * el nodo FAQPage del JSON-LD (Base.astro) y /llms.txt: así el texto coincide en los tres.
 * Solo hechos que ya están en el sitio (site.ts, SobreMi, Servicios, Consulta, Contacto).
 * Las respuestas son texto plano, sin HTML.
 */
import { areasDeAtencion, site } from "./site";

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

// "tiroides, diabetes, …, menopausia y osteoporosis" (SOMP es sigla: queda en mayúsculas).
const areas = areasDeAtencion.map((a) => (a.startsWith("SOMP") ? a : a.toLowerCase()));
const listaAreas = `${areas.slice(0, -1).join(", ")} y ${areas.at(-1)}`;
const horario = site.horario.charAt(0).toLowerCase() + site.horario.slice(1);

export const preguntas: Pregunta[] = [
  {
    pregunta: `¿Quién es la ${site.nombre}?`,
    respuesta: `La ${site.nombre} es médica internista y endocrinóloga en ${site.ciudad}, ${site.estado} (Venezuela). Es médico cirujano y especialista en Medicina Interna por la Universidad de Carabobo, y se formó en Endocrinología y Metabolismo en la Universidad de Carabobo y la Ciudad Hospitalaria Dr. Enrique Tejera.`,
  },
  {
    pregunta: "¿Qué trata una endocrinóloga?",
    respuesta: `La endocrinología se ocupa de las hormonas y el metabolismo. En su consulta, la ${site.nombre} atiende ${listaAreas}, con la mirada integral de la medicina interna.`,
  },
  {
    // TODO [DIRECCIÓN EXACTA]: cuando se conozca la dirección del consultorio, añadirla a esta respuesta
    // (desde site.ts) para que coincida con el JSON-LD y Contacto.
    pregunta: "¿Dónde atiende la Dra. Salas Abreu?",
    respuesta: `Atiende en consulta presencial en ${site.ciudad}, estado ${site.estado} (Venezuela), y en consulta online por videollamada, desde donde estés.`,
  },
  {
    pregunta: "¿Hace consultas online?",
    respuesta:
      "Sí, por videollamada. Escribes por WhatsApp para elegir fecha y hora, envías tus exámenes antes de la consulta y recibes el enlace. Sales con un plan de tratamiento y seguimiento por WhatsApp.",
  },
  {
    pregunta: "¿Cómo pido una cita?",
    respuesta: `Por WhatsApp o por teléfono al ${site.telefono}. También puedes escribir a ${site.email}.`,
  },
  {
    pregunta: "¿Qué horario tiene?",
    // site.horario ya termina en "p. m.": no se añade otro punto.
    respuesta: `Atiende de ${horario}${horario.endsWith(".") ? "" : "."}`,
  },
];
