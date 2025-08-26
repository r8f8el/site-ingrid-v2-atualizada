"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-border/10">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo Principal */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logos/logo-principal.png"
              alt="Dra. Ingrid Gontijo - Odontopediatra"
              width={180}
              height={60}
              className="h-10 sm:h-12 w-auto max-w-[160px] sm:max-w-[180px]"
              priority
            />
          </Link>

          {/* Menu de Navegação */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-3 py-2 text-sm font-medium">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/sobre" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-3 py-2 text-sm font-medium">
                    Sobre
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/servicos" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-3 py-2 text-sm font-medium">
                    Serviços
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/galeria" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-3 py-2 text-sm font-medium">
                    Galeria
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contato" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-3 py-2 text-sm font-medium">
                    Contato
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Botão CTA Principal */}
          <Button 
            asChild
            size="sm"
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white hidden md:flex text-sm px-4 py-2"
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