"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Por favor, introduce una dirección de correo electrónico válida."),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres."),
  isHuman: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requiresCaptcha, setRequiresCaptcha] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      isHuman: false,
    },
  });

  async function onSubmit(values: FormData) {
    setIsSubmitting(true);

    if (requiresCaptcha && !values.isHuman) {
      toast({
        variant: "destructive",
        title: "Verificación Fallida",
        description: "Por favor, confirma que no eres un robot.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await submitContactForm({
        name: values.name,
        email: values.email,
        message: values.message,
        isHuman: values.isHuman || false
      });

      if (result.isSpam) {
        toast({
          variant: "destructive",
          title: "Envío Bloqueado",
          description: "Tu mensaje fue marcado como spam.",
        });
      } else if (result.requiresCaptcha && !requiresCaptcha) {
        setRequiresCaptcha(true);
        toast({
          title: "Verificación Requerida",
          description: "Por favor, verifica que eres humano antes de enviar.",
        });
      } else if (result.success) {
        toast({
          title: "¡Mensaje Enviado!",
          description: "Gracias por contactarnos. Nos pondremos en contacto contigo pronto.",
        });
        form.reset();
        setRequiresCaptcha(false);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Ocurrió un Error",
        description: "Algo salió mal. Por favor, inténtalo de nuevo más tarde.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Ponte en Contacto</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            ¿Tienes alguna pregunta o quieres que trabajemos juntos?
          </p>
        </div>
        <div className="mt-12 max-w-lg mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu Nombre" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="tu.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mensaje</FormLabel>
                    <FormControl>
                      <Textarea placeholder="¿Cómo podemos ayudarte?" {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {requiresCaptcha && (
                <FormField
                  control={form.control}
                  name="isHuman"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                       <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <Label>No soy un robot</Label>
                      </div>
                    </FormItem>
                  )}
                />
              )}
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
