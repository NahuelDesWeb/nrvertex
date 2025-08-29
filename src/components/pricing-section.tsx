import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Emprendedor",
    price: "$499",
    features: ["Página Web (hasta 5 págs)", "Diseño con Plantilla Premium", "SEO Básico", "1 Mes de Mantenimiento", "Google Maps Básico"],
    cta: "Elegir Plan",
  },
  {
    name: "Negocio",
    price: "$999",
    features: ["Página Web (hasta 10 págs)", "Diseño a Medida", "SEO Avanzado", "3 Meses de Mantenimiento", "Google Maps Optimizado"],
    cta: "Elegir Plan",
    popular: true,
  },
  {
    name: "E-commerce",
    price: "Desde $1499",
    features: ["Tienda Online Completa", "Diseño Personalizado", "SEO para E-commerce", "6 Meses de Mantenimiento", "Pasarelas de Pago"],
    cta: "Contactar a Ventas",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Planes para cada Etapa de tu Negocio</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Elige el plan perfecto para lanzar o escalar tu presencia online.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-md mx-auto md:max-w-none">
          {tiers.map((tier) => (
            <Card key={tier.name} className={cn("flex flex-col", tier.popular && "border-primary border-2")}>
              {tier.popular && (
                <div className="bg-primary text-primary-foreground text-center py-1 font-bold text-sm">Más Popular</div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{tier.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl sm:text-4xl font-bold text-headline">{tier.price}</span>
                   {tier.price.startsWith("$") && <span className="text-muted-foreground"> / único pago</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="w-4 h-4 mr-2 text-primary mt-1 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.popular ? "default" : "outline"}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
