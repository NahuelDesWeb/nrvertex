import Link from "next/link"
import { Button } from "@/components/ui/button"
import ParticleBackground from "@/components/particle-background"

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] md:h-screen flex items-center justify-center text-center overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 container">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Creamos tu Presencia Online
        </h1>
        <p className="mt-4 max-w-md mx-auto text-base text-muted-foreground sm:text-lg md:mt-5 md:max-w-3xl md:text-xl">
          Diseñamos páginas web de alto impacto en WordPress y Wix, optimizadas para SEO, que convierten visitantes en clientes.
        </p>
        <div className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row sm:justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="#contact">
                Empezar Proyecto
              </Link>
            </Button>
             <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
               <Link href="#services">
                Ver Servicios
              </Link>
            </Button>
        </div>
      </div>
    </section>
  )
}
