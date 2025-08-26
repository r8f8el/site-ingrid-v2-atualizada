"use client"

import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-lilac-light/30 text-brand-text">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <Image
                src="/images/logos/logo-circular.png"
                alt="Dra. Ingrid Gontijo - Logo"
                width={64}
                height={64}
                className="mb-4"
              />
              <h3 className="text-lg font-semibold text-purple-mauve mb-2">
                Dra. Ingrid Gontijo
              </h3>
              <p className="text-blue-grey text-sm mb-4">
                Odontopediatria com amor, paciência e diversão. 
                Cuidando de sorrisos para toda a vida em Caldas Novas.
              </p>
            </div>
          </div>

          {/* Informações de Contato */}
          <div>
            <h4 className="font-semibold text-purple-mauve mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Phone className="w-4 h-4 mr-2 text-blue-light" />
                <span>(64) 99999-9999</span>
              </div>
              <div className="flex items-center text-sm">
                <Mail className="w-4 h-4 mr-2 text-blue-light" />
                <span>contato@draingrid.com.br</span>
              </div>
              <div className="flex items-start text-sm">
                <MapPin className="w-4 h-4 mr-2 text-blue-light mt-0.5" />
                <span>Caldas Novas - GO</span>
              </div>
            </div>
          </div>

          {/* Horário de Funcionamento */}
          <div>
            <h4 className="font-semibold text-purple-mauve mb-4">Horários</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-blue-light" />
                <span>Segunda a Sexta</span>
              </div>
              <div className="ml-6 text-blue-grey">
                8h às 18h
              </div>
              <div className="flex items-center mt-2">
                <Clock className="w-4 h-4 mr-2 text-blue-light" />
                <span>Sábado</span>
              </div>
              <div className="ml-6 text-blue-grey">
                8h às 12h
              </div>
            </div>
          </div>
        </div>

        {/* Menu de Links */}
        <div className="border-t border-border/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <nav className="flex flex-wrap gap-6 mb-4 md:mb-0">
              <Link href="/" className="text-sm text-blue-grey hover:text-purple-mauve transition-colors">
                Home
              </Link>
              <Link href="/sobre" className="text-sm text-blue-grey hover:text-purple-mauve transition-colors">
                Sobre
              </Link>
              <Link href="/servicos" className="text-sm text-blue-grey hover:text-purple-mauve transition-colors">
                Serviços
              </Link>
              <Link href="/galeria" className="text-sm text-blue-grey hover:text-purple-mauve transition-colors">
                Galeria
              </Link>
              <Link href="/contato" className="text-sm text-blue-grey hover:text-purple-mauve transition-colors">
                Contato
              </Link>
            </nav>
            
            <div className="text-sm text-blue-grey">
              © 2024 Dra. Ingrid Gontijo. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}