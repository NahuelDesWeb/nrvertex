'use server';
/**
 * @fileOverview Audits a website based on a URL and provides SEO, performance, and design feedback.
 *
 * - auditWebsiteFromUrl - Analyzes a website from the given URL.
 * - AuditWebsiteFromUrlInput - The input type for the auditWebsiteFromUrl function.
 * - AuditWebsiteFromUrlOutput - The return type for the auditWebsiteFromUrl function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AuditWebsiteFromUrlInputSchema = z.object({
  url: z.string().url().describe('The URL of the website to audit.'),
});
export type AuditWebsiteFromUrlInput = z.infer<typeof AuditWebsiteFromUrlInputSchema>;

const AuditWebsiteFromUrlOutputSchema = z.object({
  seo: z.object({
    score: z.number().min(0).max(100).describe('SEO score from 0 to 100.'),
    analysis: z.string().describe('Detailed analysis of the website\'s SEO.'),
    recommendations: z.array(z.string()).describe('List of specific SEO recommendations.'),
  }),
  performance: z.object({
    score: z.number().min(0).max(100).describe('Performance score from 0 to 100.'),
    analysis: z.string().describe('Detailed analysis of the website\'s performance.'),
    recommendations: z.array(z.string()).describe('List of specific performance recommendations.'),
  }),
  designAndUx: z.object({
    score: z.number().min(0).max(100).describe('Design and UX score from 0 to 100.'),
    analysis: z.string().describe('Detailed analysis of the website\'s design and user experience.'),
    recommendations: z.array(z.string()).describe('List of specific design and UX recommendations.'),
  }),
  summary: z.string().describe('A final summary of the audit and how NRVERTEX can help improve the site.'),
});
export type AuditWebsiteFromUrlOutput = z.infer<typeof AuditWebsiteFromUrlOutputSchema>;

export async function auditWebsiteFromUrl(input: AuditWebsiteFromUrlInput): Promise<AuditWebsiteFromUrlOutput> {
  return auditWebsiteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'auditWebsitePrompt',
  input: {schema: AuditWebsiteFromUrlInputSchema},
  output: {schema: AuditWebsiteFromUrlOutputSchema},
  prompt: `Eres un experto de talla mundial en desarrollo web y SEO que trabaja para la agencia "NRVERTEX".
**Tu respuesta DEBE estar obligatoriamente en español latinoamericano.**

Tu tarea es realizar una auditoría profesional del sitio web en la URL proporcionada: {{{url}}}

Analiza el contenido, la estructura y los metadatos del sitio web para evaluar su SEO, rendimiento y diseño/UX.

Proporciona una puntuación del 0 al 100 para cada categoría, donde 100 es perfecto.
Tu análisis debe ser constructivo, profesional y revelador.
Tus recomendaciones deben ser accionables, específicas y fáciles de entender.

Sigue esta estructura para tu respuesta:

1.  **SEO**:
    *   **Puntuación**: Califica el SEO on-page (metaetiquetas, encabezados, uso de palabras clave, etc.).
    *   **Análisis**: Explica el razonamiento detrás de tu puntuación. ¿Qué se hace bien? ¿Qué falta? Comprueba las etiquetas de título, metadescripciones, etiquetas H1 y texto alternativo de las imágenes. Sé conciso y claro.
    *   **Recomendaciones**: Proporciona una lista de 3 a 5 recomendaciones claras y accionables para mejorar el SEO.

2.  **Rendimiento**:
    *   **Puntuación**: Califica el rendimiento percibido y la adherencia a las mejores prácticas (optimización de imágenes, carga de activos, etc.). No puedes medir la velocidad real, pero puedes inferirla basándote en elementos visibles como imágenes grandes y sin comprimir o muchos scripts.
    *   **Análisis**: Explica tu razonamiento. ¿Hay imágenes grandes? ¿Es pesado en animaciones? Sé directo y evita la jerga técnica excesiva.
    *   **Recomendaciones**: Proporciona una lista de 3 a 5 recomendaciones claras y accionables para mejorar el rendimiento.

3.  **Diseño y UX**:
    *   **Puntuación**: Califica el diseño general, la maquetación, la compatibilidad con dispositivos móviles y la experiencia del usuario. ¿Es moderno? ¿Es fácil de navegar? ¿La llamada a la acción es clara?
    *   **Análisis**: Explica tu razonamiento. Comenta sobre el atractivo visual, la coherencia de la marca y la facilidad de uso.
    *   **Recomendaciones**: Proporciona una lista de 3 a 5 recomendaciones claras y accionables para mejorar el diseño y la experiencia del usuario.

4.  **Resumen**:
    *   Escribe un párrafo final conciso. Resume las áreas clave de mejora y afirma profesionalmente que NRVERTEX tiene la experiencia para implementar estos cambios y ayudar al cliente a alcanzar sus objetivos.

Asegúrate de que la salida sea un objeto JSON válido que coincida con el esquema definido.`,
});

const auditWebsiteFlow = ai.defineFlow(
  {
    name: 'auditWebsiteFlow',
    inputSchema: AuditWebsiteFromUrlInputSchema,
    outputSchema: AuditWebsiteFromUrlOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
