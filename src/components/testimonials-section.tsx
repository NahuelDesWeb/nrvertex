"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Ana García",
    title: "Dueña de 'Café del Sol'",
    image: "https://picsum.photos/100/100?random=1",
    dataAiHint: "happy cafe owner",
    quote: "Transformaron mi idea en una web preciosa. Ahora mis clientes reservan online y mi negocio ha crecido. ¡El SEO funciona!",
  },
  {
    name: "Carlos Pérez",
    title: "Abogado, 'Pérez y Asoc.'",
    image: "https://picsum.photos/100/100?random=2",
    dataAiHint: "professional lawyer portrait",
    quote: "Necesitaba una web profesional y seria. El equipo captó la esencia de mi firma y ahora aparezco en Google Maps. Muy recomendado.",
  },
  {
    name: "Laura Martínez",
    title: "Fundadora, 'Moda Creativa'",
    image: "https://picsum.photos/100/100?random=3",
    dataAiHint: "creative fashion founder",
    quote: "Mi tienda online en Wix es un éxito. El proceso fue rápido, y el equipo me enseñó a gestionarla. ¡Mis ventas han subido un 50%!",
  },
  {
    name: "Javier Rodríguez",
    title: "CEO, 'Soluciones Tech'",
    image: "https://picsum.photos/100/100?random=4",
    dataAiHint: "tech CEO portrait",
    quote: "El servicio de mantenimiento es excelente. Mi web en WordPress siempre está segura y rápida. Me dan una tranquilidad que no tiene precio.",
  },
]

export default function TestimonialsSection() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Nuestros Clientes, Nuestro Mayor Orgullo</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Historias de éxito de negocios que confiaron en nosotros.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          className="w-full max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="h-full flex flex-col items-center text-center p-6 bg-muted/20 rounded-lg">
                    <CardContent className="flex flex-col h-full items-center p-0">
                       <Avatar className="w-24 h-24 mb-6 border-4 border-background ring-2 ring-primary">
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      <blockquote className="italic text-lg text-foreground max-w-lg">"{testimonial.quote}"</blockquote>
                      <div className="mt-6 flex flex-col items-center">
                          <p className="font-bold text-headline text-lg">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12" />
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12" />
        </Carousel>
      </div>
    </section>
  );
}
