import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Heart, Award, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Sobre() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
                Dedicação e amor pela odontopediatria
              </h1>
              <p className="text-xl text-blue-grey leading-relaxed mb-8">
                Conheça a trajetória profissional e a filosofia de cuidado 
                da Dra. Ingrid Gontijo, especialista em transformar 
                a experiência odontológica infantil.
              </p>
              <Button 
                asChild
                size="lg"
                className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
              >
                <Link href="https://wa.me/5564999999999?text=Ol%C3%A1%2C%20Dra.%20Ingrid%21%20Gostaria%20de%20agendar%20uma%20consulta.">
                  Agendar Consulta
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="text-center">
                  <div className="relative w-80 h-80 mx-auto mb-4">
                    <Image
                      src="/images/fotos/dra-ingrid-minnie.jpg"
                      alt="Dra. Ingrid Gontijo - Odontopediatra"
                      fill
                      className="rounded-full object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </div>
                  <p className="text-blue-grey">Dra. Ingrid Gontijo - Especialista em Odontopediatria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biografia */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-8 text-center">
              Minha História
            </h2>
            
            <div className="prose max-w-none text-lg text-blue-grey leading-relaxed space-y-6">
              <p>
                A Dra. Ingrid Gontijo é uma profissional apaixonada pela odontopediatria, 
                com uma trajetória dedicada exclusivamente ao cuidado dos sorrisos infantis. 
                Formada em Odontologia e especialista em Odontopediatria, ela encontrou 
                sua vocação em trabalhar com crianças desde o início de sua carreira.
              </p>
              
              <p>
                Sua filosofia de trabalho é baseada no atendimento humanizado e lúdico, 
                onde cada consulta é cuidadosamente planejada para ser uma experiência 
                positiva. A Dra. Ingrid acredita que a primeira experiência de uma criança 
                no dentista pode determinar sua relação com a saúde bucal por toda a vida.
              </p>
              
              <p>
                Com técnicas modernas e um ambiente especialmente projetado para o 
                conforto infantil, ela transforma cada atendimento em uma aventura 
                educativa e divertida. Seu consultório em Caldas Novas é reconhecido 
                pela excelência no atendimento e pela capacidade de conquistar até 
                mesmo as crianças mais ansiosas.
              </p>
              
              <p>
                Além do atendimento clínico, a Dra. Ingrid é uma defensora da prevenção 
                e da educação em saúde bucal, oferecendo orientação completa aos pais 
                sobre os cuidados necessários em cada fase do desenvolvimento infantil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formação e Experiência */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Formação e Experiência
            </h2>
            <p className="text-xl text-blue-grey">
              Qualificação e experiência para o melhor cuidado do seu filho
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-none shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-purple-mauve" />
                </div>
                <h3 className="text-lg font-semibold text-brand-text mb-2">
                  Formação
                </h3>
                <p className="text-blue-grey text-sm">
                  Graduação em Odontologia e Especialização em Odontopediatria
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-blue-light" />
                </div>
                <h3 className="text-lg font-semibold text-brand-text mb-2">
                  Especialização
                </h3>
                <p className="text-blue-grey text-sm">
                  Especialista em Odontopediatria com foco em atendimento lúdico
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-grey/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-grey" />
                </div>
                <h3 className="text-lg font-semibold text-brand-text mb-2">
                  Experiência
                </h3>
                <p className="text-blue-grey text-sm">
                  Anos de dedicação exclusiva ao atendimento infantil
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-purple-mauve" />
                </div>
                <h3 className="text-lg font-semibold text-brand-text mb-2">
                  Filosofia
                </h3>
                <p className="text-blue-grey text-sm">
                  Atendimento humanizado com amor, paciência e diversão
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Missão</h3>
              <p className="text-blue-grey leading-relaxed">
                Proporcionar uma experiência odontológica positiva e educativa 
                para crianças, promovendo a saúde bucal desde a primeira infância 
                com técnicas lúdicas e atendimento humanizado.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Visão</h3>
              <p className="text-blue-grey leading-relaxed">
                Ser referência em odontopediatria em Caldas Novas, 
                transformando a percepção das crianças sobre o dentista 
                e criando uma geração com hábitos saudáveis de higiene bucal.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Valores</h3>
              <p className="text-blue-grey leading-relaxed">
                Amor, paciência, respeito, ética profissional, 
                inovação em técnicas lúdicas, educação preventiva 
                e compromisso com a excelência no atendimento infantil.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}