/**
 * /llms.txt (convención https://llmstxt.org): resumen en Markdown para modelos de IA.
 * Se genera en el build desde src/data/site.ts y src/data/preguntas.ts, así no se desincroniza
 * del sitio. Sale como dist/llms.txt (output: 'static').
 */
import type { APIRoute } from 'astro';
import { areasDeAtencion, instagramUrl, navLinks, site } from '../data/site';
import { preguntas } from '../data/preguntas';

export const GET: APIRoute = ({ site: astroSite }) => {
  const base = (astroSite ?? new URL(site.url)).href; // con barra final
  const perfiles = [instagramUrl, ...site.perfiles];

  const texto = `# ${site.nombre}

> ${site.nombre} es médica internista y endocrinóloga en ${site.ciudad}, ${site.estado} (Venezuela). Atiende en consulta presencial en ${site.ciudad} y en consulta online por videollamada. Sitio oficial: ${site.url}

También conocida como: ${site.nombresAlternativos.join(', ')}.

## Datos

- Nombre completo: ${site.nombre}
- Cargo: ${site.cargo}
- Especialidad: ${site.especialidad}
- Formación: Médico Cirujano y especialista en Medicina Interna por la Universidad de Carabobo; Endocrinología y Metabolismo en la Universidad de Carabobo y la Ciudad Hospitalaria Dr. Enrique Tejera
- Ubicación: ${site.direccion}, Venezuela
- Áreas de atención: ${areasDeAtencion.join(', ')}
- Modalidades de consulta: presencial en ${site.ciudad}; online por videollamada
- Horario: ${site.horario}
- Teléfono y WhatsApp: ${site.telefono} (+${site.telefonoIntl})
- Correo: ${site.email}
- Instagram: @${site.instagram} (${instagramUrl})
- Web: ${site.url}

## Secciones del sitio

${navLinks.map((l) => `- [${l.label}](${base}${l.href})`).join('\n')}

## Preguntas frecuentes

${preguntas.map((p) => `### ${p.pregunta}\n\n${p.respuesta}`).join('\n\n')}

## Perfiles oficiales

${perfiles.map((u) => `- ${u}`).join('\n')}
`;

  return new Response(texto, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
