import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brush, GanttChartSquare, Rocket, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Brush className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    title: "Diseños a Medida",
    description: "Creamos páginas web únicas que reflejan tu marca y atraen a tus clientes. Nos especializamos en WordPress y Wix.",
  },
  {
    icon: <Rocket className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    title: "Optimización SEO",
    description: "Posicionamos tu web en los primeros lugares de Google para que tus clientes te encuentren antes que a la competencia.",
  },
  {
    icon: <GanttChartSquare className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    title: "Rendimiento Garantizado",
    description: "Optimizamos la velocidad y el rendimiento de tu sitio para ofrecer la mejor experiencia de usuario y mejorar tu ranking.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    title: "Soporte Continuo",
    description: "Ofrecemos planes de mantenimiento para que tu web esté siempre actualizada, segura y funcionando a la perfección.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">¿Por Qué Elegirnos?</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Tu éxito es nuestro objetivo. Te damos las herramientas para triunfar online.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center border-0 shadow-none">
              <CardHeader className="items-center">
                {feature.icon}
                <CardTitle className="mt-4 text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
