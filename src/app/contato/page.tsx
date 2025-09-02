"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Contato() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl lg:text-5xl font-bold text-brand-text mb-6"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Entre em Contato
          </motion.h1>
          <motion.p 
            className="text-xl text-blue-grey max-w-2xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Estamos prontos para cuidar do sorriso do seu filho. 
            Entre em contato conosco e agende sua consulta.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              asChild
              size="lg"
              className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
            >
              <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Direto
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Informações de Contato */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Informações */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-brand-text mb-8">
                Informações de Contato
              </h2>
              
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="border-none shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-mauve/10 rounded-full flex items-center justify-center">
                          <Phone className="w-6 h-6 text-purple-mauve" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-brand-text">Telefone</h3>
                          <p className="text-blue-grey">(64) 99241-4928</p>
                          <p className="text-sm text-blue-grey">Clique para ligar diretamente</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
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
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="border-none shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-grey/20 rounded-full flex items-center justify-center">
                          <MapPin className="w-6 h-6 text-blue-grey" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-brand-text">Endereço</h3>
                          <Link href="https://www.google.com/maps/place/Av.+C,+Qd.+33,+Lt.+27B,+Sala+B+-+Itagua%C3%AD+II,+Caldas+Novas+-+GO,+75682-096/@-17.7445549,-48.6248967,17z/data=!3m1!4b1!4m6!3m5!1s0x9361dad08f99ed69:0x7b7c4f5e4d4c4c4d!8m2!3d-17.7445549!4d-48.6248967!16s%2Fg%2F11syz3_vwx?entry=ttu" target="_blank" className="text-blue-grey hover:text-purple-mauve transition-colors">
                            <p>Avenida C, QD 33, LT 27B, Sala B,</p>
                            <p>Itaguaí II Caldas Novas GO, 75682-096, Brasil</p>
                          </Link>
                          <p className="text-sm text-blue-grey">Localização central e de fácil acesso</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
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
                            <p className="text-sm mt-1">Urgências: 24h via WhatsApp</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>

            {/* Formulário de Contato */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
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
                        placeholder="(64) 99241-4928"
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
                      <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Abrir WhatsApp
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Nossa Localização
            </h2>
            <p className="text-xl text-blue-grey">
              Estamos localizados em uma região central de Caldas Novas, 
              de fácil acesso e com estacionamento disponível.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-blue-light/20 to-purple-mauve/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-purple-mauve mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-brand-text mb-2">
                      Mapa Interativo
                    </h3>
                    <p className="text-blue-grey">
                      Avenida C, QD 33, LT 27B, Sala B<br />
                      Itaguaí II Caldas Novas GO, 75682-096
                    </p>
                    <Button 
                      asChild
                      className="mt-4 bg-purple-mauve hover:bg-purple-mauve/90 text-white"
                    >
                      <Link href="https://www.google.com/maps/place/Av.+C,+Qd.+33,+Lt.+27B,+Sala+B+-+Itagua%C3%AD+II,+Caldas+Novas+-+GO,+75682-096/@-17.7445549,-48.6248967,17z/data=!3m1!4b1!4m6!3m5!1s0x9361dad08f99ed69:0x7b7c4f5e4d4c4c4d!8m2!3d-17.7445549!4d-48.6248967!16s%2Fg%2F11syz3_vwx?entry=ttu" target="_blank">
                        Ver no Google Maps
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-blue-grey">
              Respostas rápidas para as dúvidas mais comuns
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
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
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}