import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";
import { Icons } from "./icons";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Icons.logo className="h-6 w-6" />
              <span className="text-lg font-bold">NRVERTEX</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Tu socio para el éxito en el mundo digital.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold">Navegación</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Servicios</Link></li>
                <li><Link href="#pricing" className="text-sm text-muted-foreground hover:text-primary">Precios</Link></li>
                <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-primary">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Política de Privacidad</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Términos de Servicio</Link></li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
             <h3 className="font-semibold">Síguenos</h3>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="GitHub"><Github className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NRVERTEX. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
