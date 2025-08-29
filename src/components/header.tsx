"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { Icons } from "@/components/icons"

const navLinks = [
  { href: "#features", label: "Ventajas" },
  { href: "#services", label: "Servicios" },
  { href: "#audit", label: "Auditoría IA" },
  { href: "#pricing", label: "Planes" },
  { href: "#testimonials", label: "Testimonios" },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('');
  const [hoveredLink, setHoveredLink] = React.useState('');

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const yOffset = -80; 
        const y = targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
    setIsMobileMenuOpen(false);
  }

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('');
    setIsMobileMenuOpen(false);
  };


  const handleScroll = React.useCallback(() => {
    const yOffset = window.scrollY + window.innerHeight / 2;
    
    if (window.scrollY < 200) {
      setActiveSection('');
      return;
    }

    const sections = navLinks.map(link => document.getElementById(link.href.substring(1))).filter(Boolean);
    let currentSection = '';

    for (const section of sections) {
        if (section && section.offsetTop <= yOffset && section.offsetTop + section.offsetHeight > yOffset) {
            currentSection = section.id;
            break;
        }
    }
    setActiveSection(currentSection);
  }, []);


  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const NavLink = ({ href, label, className = "" }: { href: string; label: string; className?: string }) => {
    const isActive = activeSection === href.substring(1);
    const isHovered = hoveredLink === href;

    return (
      <a
        href={href}
        onMouseEnter={() => setHoveredLink(href)}
        onMouseLeave={() => setHoveredLink('')}
        onClick={(e) => handleNavLinkClick(e, href)}
        className={cn(
          "text-sm font-medium transition-colors duration-200 px-4 py-2.5 rounded-full",
          "hover:bg-primary/10 hover:text-primary",
           isActive && !isHovered ? "bg-primary/10 text-primary" : "text-card-foreground/80",
          className
        )}
      >
        {label}
      </a>
    )
  }

  return (
    <>
      <header
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center justify-center"
      >
        <div className="flex items-center space-x-2 bg-card/80 backdrop-blur-sm text-card-foreground p-1.5 rounded-full shadow-lg border">
          <a href="/" onClick={handleHomeClick} className="mr-2 flex items-center space-x-2 pl-2">
            <span className="font-bold">NRVERTEX</span>
          </a>
          <nav className="flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <Button asChild size="lg" className="rounded-full h-[44px] py-2.5 text-sm">
            <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')}>Contacto</a>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <header
        className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden"
      >
        <div className="container flex h-16 items-center">
          <a href="/" onClick={handleHomeClick} className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span className="font-bold">NRVERTEX</span>
          </a>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-11 w-11">
                  <Menu className="h-7 w-7" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col h-full py-6">
                  <a href="/" onClick={handleHomeClick} className="mb-8 flex items-center space-x-2">
                    <Icons.logo className="h-6 w-6" />
                    <span className="font-bold">NRVERTEX</span>
                  </a>
                  <nav className="flex flex-col space-y-2">
                    {[...navLinks, { href: "#contact", label: "Contacto" }].map((link) => (
                       <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavLinkClick(e, link.href)}
                        className="text-lg font-medium py-4 px-2 rounded-md hover:bg-accent"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
