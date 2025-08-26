"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-border/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Principal */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-bold text-purple-mauve">
              <span className="text-purple-mauve">DRA. INGRID GONTIJO</span>
              <br />
              <span className="text-sm text-blue-grey font-normal tracking-wide">ODONTOPEDIATRA</span>
            </div>
          </Link>

          {/* Menu de Navegação */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/sobre" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2">
                    Sobre
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/servicos" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2">
                    Serviços
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/galeria" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2">
                    Galeria
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contato" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2">
                    Contato
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Botão CTA Principal */}
          <Button 
            asChild
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white hidden md:flex"
          >
            <Link href="https://wa.me/5564999999999?text=Olá, Dra. Ingrid! Gostaria de agendar uma consulta.">
              Agendar Consulta
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}