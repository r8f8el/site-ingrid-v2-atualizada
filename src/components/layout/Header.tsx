"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-border/10">
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Principal */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logos/logo-principal.png"
              alt="Dra. Ingrid Gontijo - Odontopediatra"
              width={550}
              height={160}
              className="h-28 sm:h-32 lg:h-36 w-auto max-w-[420px] sm:max-w-[480px] lg:max-w-[550px]"
              priority
            />
          </Link>

          {/* Menu de Navegação */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/sobre" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium">
                    Sobre
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/servicos" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium">
                    Serviços
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/galeria" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium">
                    Galeria
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contato" legacyBehavior passHref>
                  <NavigationMenuLink className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium">
                    Contato
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Botão CTA Principal */}
          <Button 
            asChild
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white hidden md:flex px-6 py-3 text-base font-medium"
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