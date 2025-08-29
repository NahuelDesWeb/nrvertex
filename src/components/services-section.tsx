"use client"

import * as React from "react";
import { Code, Search, ShoppingCart, Tv, Map, Wrench, Annoyed, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import AnimatedCard from "./animated-card";

const services = [
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary"><path d="M16.5 20.5 22 15l-5.5-5.5"/><path d="m3.5 11.5 5.5-5.5 5.5 5.5"/><path d="M12 17.5V3"/><path d="m20 21-8-8-4 4-8-8"/></svg>,
        title: "Publicidad SEM (Google Ads)",
        description: "Atrae clientes de inmediato con campañas de pago en Google. Creamos y optimizamos tus anuncios para un retorno de inversión máximo.",
        className: "md:col-span-1",
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary"><path d="M12 3a9 9 0 0 1 9 9h-2a7 7 0 0 0-7-7V3Z"/><path d="M14.5 3.5c-1.28 1.28-2.05 2.9-2.2 4.65h-1.65c.14-1.8 1.04-3.5 2.4-4.8l-.55-.85Z"/><path d="M14.24 21c-1.8-1.5-3-3.6-3-5.9a4 4 0 0 1 4-4h.01c2.18 0 4.14 1.74 4.24 3.92.1 2.22-1.68 4.08-3.9 4.08a4.35 4.35 0 0 1-1.35-.2Z"/><path d="M3 12a9 9 0 0 0 9 9v-2a7 7 0 0 1-7-7H3Z"/><path d="m4.15 15.25-.55.85c1.36 1.3 3 2.2 4.8 2.4v-1.65c-1.75-.15-3.37-.92-4.65-2.2Z"/></svg>,
        title: "Desarrollo con WordPress",
        description: "Creamos sitios web robustos, profesionales y autogestionables para cualquier tipo de negocio.",
        className: "md:col-span-1",
    },
    {
        icon: <ShoppingCart className="w-8 h-8 text-primary" />,
        title: "Tiendas Online (E-commerce)",
        description: "Diseñamos tiendas online completas y funcionales para que vendas tus productos en internet 24/7.",
        className: "md:col-span-1",
    },
    {
        icon: <Search className="w-8 h-8 text-primary" />,
        title: "Optimización SEO",
        description: "Mejoramos tu ranking en Google para atraer más clientes de forma orgánica y superar a tu competencia.",
        className: "md:col-span-1",
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary"><path d="M13.2 21.9a1 1 0 0 0 1.6 1.2l5-4a1 1 0 0 0-1.6-1.2l-5 4Z"/><path d="m2.3 13.4.9-.4c.3-.1.5-.4.4-.7l-1-4c-.1-.3-.4-.5-.7-.4l-.9.4c-.3.1-.5.4-.4.7l1 4c.1.3.4.5.7.4Z"/><path d="m8.6 12.6.9-.4c.3-.1.5-.4.4-.7l-1-4c-.1-.3-.4-.5-.7-.4l-.9.4c-.3.1-.5.4-.4.7l1 4c.1.3.4.5.7.4Z"/><path d="m14.8 11.8.9-.4c.3-.1.5-.4.4-.7l-1-4c-.1-.3-.4-.5-.7-.4l-.9.4c-.3.1-.5.4-.4.7l1 4c.1.3.4.5.7.4Z"/><path d="m14.8 2.2-3.1 3.1c-1.2 1.2-1.2 3.1 0 4.2l.4.4c1.2 1.2 3.1 1.2 4.2 0l3.1-3.1c1.2-1.2 1.2-3.1 0-4.2l-.4-.4a3 3 0 0 0-4.2 0Z"/><path d="M8.2 3.8a1 1 0 0 0-1.6-1.2l-4 5a1 1 0 0 0 1.2 1.6l4-5Z"/></svg>,
        title: "Desarrollo con Wix Studio",
        description: "Perfecto para diseños visualmente impactantes y un lanzamiento rápido. Genial para portafolios y pequeñas empresas.",
        className: "md:col-span-2",
    },
    {
        icon: <Wrench className="w-8 h-8 text-primary" />,
        title: "Mantenimiento Web",
        description: "Nos aseguramos de que tu web esté siempre segura, rápida y actualizada para tu tranquilidad.",
        className: "md:col-span-1",
    },
    {
        icon: <Map className="w-8 h-8 text-primary" />,
        title: "Google Maps",
        description: "Optimizamos tu perfil de negocio para que tu empresa destaque en búsquedas y mapas locales.",
        className: "md:col-span-1",
    },
    {
        icon: <Code className="w-8 h-8 text-primary" />,
        title: "Diseño Responsive",
        description: "Garantizamos que tu web se vea y funcione perfectamente en móviles, tablets y ordenadores.",
        className: "md:col-span-1",
    }
];


export default function ServicesSection() {
    return (
        <section id="services" className="py-16 sm:py-20 lg:py-24">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Impulsamos tu Negocio en el Mundo Digital</h2>
                    <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                        Desde una web impactante hasta una estrategia SEO ganadora, te ofrecemos todo para crecer.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <AnimatedCard 
                            key={service.title} 
                            className={cn("h-full", service.className)}
                            delay={index * 100}
                        >
                            <Card className="flex flex-col h-full bg-card/60 hover:bg-card/90 transition-colors duration-300">
                                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                    {service.icon}
                                    <CardTitle className="text-lg font-bold">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{service.description}</p>
                                </CardContent>
                            </Card>
                        </AnimatedCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
