"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Heart, Award, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Sobre() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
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
                <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
                  Agendar Consulta
                </Link>
              </Button>
            </motion.div>
            <motion.div 
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full flex justify-center">
                <div className="relative w-80 h-80 mx-auto mb-4">
                  <Image
                    src="/images/fotos/dra-ingrid-minnie.jpg"
                    alt="Dra. Ingrid Gontijo - Odontopediatra"
                    fill
                    className="rounded-full object-cover"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
              </div>
              <p className="text-blue-grey text-center">Dra. Ingrid Gontijo - Especialista em Odontopediatria</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Biografia */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-8 text-center">
              Minha História
            </h2>
            
            <div className="prose max-w-none text-lg text-blue-grey leading-relaxed space-y-6">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                Sou a Ingrid Gontijo, dentista apaixonada pela odontopediatria e dedicada ao cuidado dos sorrisos infantis.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Me formei em Odontologia pela Unitri – Uberlândia em 2021 e concluí minha especialização em Odontopediatria pela São Leopoldo Mandic – Campinas em 2024. No mesmo ano, também finalizei minha habilitação em sedação consciente na mesma instituição.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Desde a faculdade, descobri minha afinidade com o atendimento infantil e encontrei minha vocação em cuidar e educar os pequenos pacientes com carinho e dedicação.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Minha filosofia é baseada no atendimento humanizado e lúdico, porque acredito que a primeira experiência da criança no dentista pode influenciar para sempre sua relação com a saúde bucal.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Com técnicas modernas e um ambiente planejado especialmente para o conforto infantil, busco transformar cada consulta em uma experiência educativa e divertida.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                Aqui em Caldas Novas, tenho o privilégio de atender famílias que confiam no meu trabalho, ajudando até mesmo as crianças mais ansiosas a se sentirem seguras e acolhidas.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Além do atendimento clínico, acredito muito na prevenção e na orientação aos pais, para que cada fase do desenvolvimento infantil seja acompanhada de saúde, cuidado e sorrisos felizes.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Formação e Experiência */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Formação e Experiência
            </h2>
            <p className="text-xl text-blue-grey">
              Qualificação e experiência para o melhor cuidado do seu filho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-8 h-8 text-purple-mauve" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Formação
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Graduada em Odontologia pela Unitri – Uberlândia (2021).
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-blue-light" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Especialização
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Especialista em Odontopediatria pela São Leopoldo Mandic – Campinas (2024), com habilitação em Sedação Consciente.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-grey/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-grey" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Experiência
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Atuação dedicada ao atendimento infantil, unindo técnica e acolhimento para transformar cada consulta em um momento positivo.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-purple-mauve" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Filosofia
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Cuidar com amor, paciência e diversão, tornando a ida ao dentista uma experiência leve e educativa para os pequenos.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-20 h-20 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Missão</h3>
              <p className="text-blue-grey leading-relaxed">
                Proporcionar uma experiência odontológica positiva e educativa 
                para crianças, promovendo a saúde bucal desde a primeira infância 
                com técnicas lúdicas e atendimento humanizado.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-20 h-20 bg-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Visão</h3>
              <p className="text-blue-grey leading-relaxed">
                Ser referência em odontopediatria em Caldas Novas, 
                transformando a percepção das crianças sobre o dentista 
                e criando uma geração com hábitos saudáveis de higiene bucal.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-20 h-20 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">Valores</h3>
              <p className="text-blue-grey leading-relaxed">
                Amor, paciência, respeito, ética profissional, 
                inovação em técnicas lúdicas, educação preventiva 
                e compromisso com a excelência no atendimento infantil.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}