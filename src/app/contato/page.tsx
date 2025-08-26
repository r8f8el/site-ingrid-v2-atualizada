import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function Contato() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
            Entre em Contato
          </h1>
          <p className="text-xl text-blue-grey max-w-2xl mx-auto leading-relaxed mb-8">
            Estamos prontos para cuidar do sorriso do seu filho. 
            Entre em contato conosco e agende sua consulta.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
          >
            <Link href="https://wa.me/5564999999999?text=Ol%C3%A1%2C%20Dra.%20Ingrid%21%20Gostaria%20de%20agendar%20uma%20consulta.">
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Direto
            </Link>
          </Button>
        </div>
      </section>

      {/* Informações de Contato */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Informações */}
            <div>
              <h2 className="text-3xl font-bold text-brand-text mb-8">
                Informações de Contato
              </h2>
              
              <div className="space-y-6">
                <Card className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-mauve/10 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-purple-mauve" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-text">Telefone</h3>
                        <p className="text-blue-grey">(64) 99999-9999</p>
                        <p className="text-sm text-blue-grey">Clique para ligar diretamente</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-light/20 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-blue-light" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-text">E-mail</h3>
                        <p className="text-blue-grey">contato@draingridgontijo.com.br</p>
                        <p className="text-sm text-blue-grey">Resposta em até 24 horas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-grey/20 rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-blue-grey" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-text">Endereço</h3>
                        <p className="text-blue-grey">Caldas Novas - GO</p>
                        <p className="text-sm text-blue-grey">Localização central e de fácil acesso</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-cream/50 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-purple-mauve" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-text">Horário de Funcionamento</h3>
                        <div className="text-blue-grey">
                          <p>Segunda a Sexta: 8h às 18h</p>
                          <p>Sábado: 8h às 12h</p>
                          <p className="text-sm mt-1">Urgências: 24h via WhatsApp</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Formulário de Contato */}
            <div>
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-brand-text">
                    Envie uma Mensagem
                  </CardTitle>
                  <p className="text-blue-grey">
                    Preencha o formulário abaixo e entraremos em contato o mais breve possível.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-brand-text mb-2 block">
                        Nome do Responsável *
                      </label>
                      <Input 
                        placeholder="Seu nome completo"
                        className="border-border/20 focus:border-purple-mauve"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-brand-text mb-2 block">
                        Telefone *
                      </label>
                      <Input 
                        placeholder="(64) 99999-9999"
                        className="border-border/20 focus:border-purple-mauve"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-brand-text mb-2 block">
                      E-mail
                    </label>
                    <Input 
                      type="email"
                      placeholder="seu@email.com"
                      className="border-border/20 focus:border-purple-mauve"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-brand-text mb-2 block">
                      Nome da Criança
                    </label>
                    <Input 
                      placeholder="Nome da criança"
                      className="border-border/20 focus:border-purple-mauve"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-brand-text mb-2 block">
                      Idade da Criança
                    </label>
                    <Input 
                      placeholder="Ex: 5 anos"
                      className="border-border/20 focus:border-purple-mauve"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-brand-text mb-2 block">
                      Mensagem *
                    </label>
                    <Textarea 
                      placeholder="Conte-nos como podemos ajudar você e seu filho. Descreva qualquer preocupação específica ou tipo de atendimento desejado."
                      rows={4}
                      className="border-border/20 focus:border-purple-mauve resize-none"
                    />
                  </div>

                  <Button 
                    className="w-full bg-purple-mauve hover:bg-purple-mauve/90 text-white"
                    size="lg"
                  >
                    Enviar Mensagem
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-blue-grey mb-3">
                      Ou entre em contato diretamente via WhatsApp:
                    </p>
                    <Button 
                      asChild
                      variant="outline"
                      className="border-green-500 text-green-600 hover:bg-green-500 hover:text-white"
                    >
                      <Link href="https://wa.me/5564999999999?text=Ol%C3%A1%2C%20Dra.%20Ingrid%21%20Gostaria%20de%20agendar%20uma%20consulta.">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Abrir WhatsApp
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Nossa Localização
            </h2>
            <p className="text-xl text-blue-grey">
              Estamos localizados em uma região central de Caldas Novas, 
              de fácil acesso e com estacionamento disponível.
            </p>
          </div>

          <Card className="border-none shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-blue-light/20 to-purple-mauve/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-purple-mauve mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-brand-text mb-2">
                    Mapa Interativo
                  </h3>
                  <p className="text-blue-grey">
                    Caldas Novas - GO
                  </p>
                  <Button 
                    asChild
                    className="mt-4 bg-purple-mauve hover:bg-purple-mauve/90 text-white"
                  >
                    <Link href="https://maps.google.com" target="_blank">
                      Ver no Google Maps
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-blue-grey">
              Respostas rápidas para as dúvidas mais comuns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-brand-text mb-3">
                  Quando devo levar meu filho ao dentista pela primeira vez?
                </h3>
                <p className="text-blue-grey text-sm">
                  Recomendamos a primeira consulta quando aparecer o primeiro dentinho 
                  ou até o primeiro ano de idade, o que acontecer primeiro.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-brand-text mb-3">
                  O atendimento é realmente diferenciado para crianças?
                </h3>
                <p className="text-blue-grey text-sm">
                  Sim! Utilizamos técnicas lúdicas, ambiente decorado e 
                  equipamentos adaptados para tornar a experiência divertida e confortável.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-brand-text mb-3">
                  Atendem emergências?
                </h3>
                <p className="text-blue-grey text-sm">
                  Sim, atendemos urgências odontológicas. Entre em contato via WhatsApp 
                  para orientação imediata em situações de emergência.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-brand-text mb-3">
                  Como agendar uma consulta?
                </h3>
                <p className="text-blue-grey text-sm">
                  O agendamento pode ser feito via WhatsApp, telefone ou através 
                  do formulário desta página. Resposta garantida em até 24 horas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}