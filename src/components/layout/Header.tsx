"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-border/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Principal */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logos/logo-principal.png"
              alt="Dra. Ingrid Gontijo - Odontopediatra"
              width={450}
              height={125}
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-[350px] sm:max-w-[400px] lg:max-w-[450px]"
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
            size="default"
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white hidden md:flex px-6 py-3 text-base font-medium"
          >
            <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
              Agendar Consulta
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}