"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header className={`bg-white shadow-sm border-b border-border/10 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile: Centered Logo */}
          <div className="md:hidden flex items-center justify-center w-full">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logos/logo-principal.png"
                alt="Dra. Ingrid Gontijo - Odontopediatra"
                width={450}
                height={125}
                className="h-16 w-auto max-w-[280px]"
                priority
              />
            </Link>
          </div>

          {/* Desktop: Left-aligned Logo */}
          <Link href="/" className="hidden md:flex flex-shrink-0">
            <Image
              src="/images/logos/logo-principal.png"
              alt="Dra. Ingrid Gontijo - Odontopediatra"
              width={450}
              height={125}
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-[350px] sm:max-w-[400px] lg:max-w-[450px]"
              priority
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-brand-text hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-mauve"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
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

          {/* Mobile CTA Button */}
          <Button 
            asChild
            size="sm"
            className="md:hidden bg-purple-mauve hover:bg-purple-mauve/90 text-white px-4 py-2 text-sm font-medium"
          >
            <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
              Agendar
            </Link>
          </Button>

          {/* Desktop CTA Button */}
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

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/sobre" 
                className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link 
                href="/servicos" 
                className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </Link>
              <Link 
                href="/galeria" 
                className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Galeria
              </Link>
              <Link 
                href="/contato" 
                className="text-brand-text hover:text-purple-mauve transition-colors px-4 py-2 text-base font-medium rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}