"use server";

import { analyzeContactFormForSpam } from '@/ai/flows/analyze-contact-form-for-spam';
import { provideAIChatbotForSupport } from '@/ai/flows/provide-ai-chatbot-for-support';
import { auditWebsiteFromUrl } from '@/ai/flows/audit-website-from-url';
import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
  isHuman: z.boolean(),
});

type ContactFormInput = z.infer<typeof contactFormSchema>;

export async function submitContactForm(input: ContactFormInput) {
  const analysis = await analyzeContactFormForSpam({
    name: input.name,
    email: input.email,
    message: input.message,
  });

  if (analysis.isSpam && !input.isHuman) {
    return { isSpam: true, requiresCaptcha: false, success: false };
  }

  if (analysis.requiresCaptcha && !input.isHuman) {
    return { isSpam: false, requiresCaptcha: true, success: false };
  }

  // If we've passed the checks, we can proceed.
  // In a real app, you would send an email or save to a database here.
  console.log("Formulario de contacto enviado:", input);

  return { isSpam: false, requiresCaptcha: false, success: true };
}

const messageSchema = z.object({
  role: z.enum(['user', 'bot']),
  content: z.string(),
});

const chatbotSchema = z.object({
  history: z.array(messageSchema),
  userQuery: z.string(),
});

type ChatbotInput = z.infer<typeof chatbotSchema>;

export async function getChatbotResponse(input: ChatbotInput) {
  try {
    const response = await provideAIChatbotForSupport({
      history: input.history,
      userQuery: input.userQuery,
    });
    return { success: true, response: response.chatbotResponse };
  } catch (error) {
    console.error("Error al obtener la respuesta del chatbot:", error);
    return { success: false, response: "Lo siento, tengo problemas para conectarme. Por favor, inténtalo de nuevo más tarde." };
  }
}

const auditSchema = z.object({
    url: z.string().url(),
});

type AuditInput = z.infer<typeof auditSchema>;

export async function auditWebsite(input: AuditInput) {
    try {
        const response = await auditWebsiteFromUrl({ url: input.url });
        return { success: true, report: response };
    } catch (error) {
        console.error("Error al auditar el sitio web:", error);
        return { success: false, error: "No se pudo completar el análisis. Asegúrate de que la URL sea correcta y accesible. Si el problema persiste, el sitio podría estar bloqueando nuestros servidores." };
    }
}
