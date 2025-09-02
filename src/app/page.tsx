"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Smile, Shield, Baby, Star } from "lucide-react"
import { motion } from "framer-motion"
import { Parallax } from "react-scroll-parallax"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-brand-text leading-tight">
                Cuidando de sorrisos para toda a vida
              </h1>
              <p className="text-xl text-blue-grey leading-relaxed">
                Odontopediatria com amor, paciência e diversão para uma experiência sem traumas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  asChild
                  size="lg"
                  className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
                >
                  <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
                    Agendar pelo WhatsApp
                  </Link>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-purple-mauve text-purple-mauve hover:bg-purple-mauve hover:text-white"
                >
                  <Link href="/sobre">
                    Conheça a Dra. Ingrid
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative w-full flex justify-center">
                <div className="relative w-80 h-80 mx-auto">
                  <Parallax translateY={[-20, 20]}>
                    <Image
                      src="/images/fotos/dra-ingrid-bebe-crianca.jpg"
                      alt="Dra. Ingrid com bebê e criança"
                      fill
                      className="rounded-full object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </Parallax>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção de Destaques */}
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
              Um cuidado especial para cada sorriso
            </h2>
            <p className="text-xl text-blue-grey max-w-2xl mx-auto">
              Transformamos cada consulta em uma experiência positiva e divertida para seu filho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Atendimento Lúdico */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-purple-mauve" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-3">
                    Atendimento Lúdico
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Transformamos a consulta em uma brincadeira divertida e educativa.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Ambiente Aconchegante */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-blue-light" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-3">
                    Ambiente Aconchegante
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Um espaço pensado para o conforto e a diversão dos pequenos.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Foco em Prevenção */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-grey/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-blue-grey" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-3">
                    Foco em Prevenção
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Ensinando desde cedo a importância de cuidar dos dentes.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pré-natal Odontológico */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Baby className="w-8 h-8 text-purple-mauve" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-3">
                    Pré-natal Odontológico
                  </h3>
                  <p className="text-blue-grey text-sm">
                    Cuidado que começa desde a gestação para uma vida saudável.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção Conheça a Dra. Ingrid */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-6">
                Conheça a Dra. Ingrid
              </h2>
              <p className="text-lg text-blue-grey mb-6 leading-relaxed">
                Com anos de experiência em odontopediatria, a Dra. Ingrid Gontijo 
                dedica sua carreira ao cuidado especializado dos sorrisos infantis. 
                Sua filosofia é baseada no atendimento humanizado, onde cada criança 
                se sente segura e confortável.
              </p>
              <p className="text-lg text-blue-grey mb-8 leading-relaxed">
                Especialista em tornar a ida ao dentista uma experiência positiva, 
                a Dra. Ingrid utiliza técnicas lúdicas e um ambiente acolhedor 
                para conquistar a confiança dos pequenos pacientes.
              </p>
              <Button 
                asChild
                size="lg"
                className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
              >
                <Link href="/sobre">
                  Saiba mais sobre a Dra. Ingrid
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
                <div className="relative w-80 h-80 mx-auto">
                  <Parallax translateY={[20, -20]}>
                    <Image
                      src="/images/fotos/dra-ingrid-minnie.jpg"
                      alt="Dra. Ingrid com paciente usando óculos da Minnie"
                      fill
                      className="rounded-full object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </Parallax>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção de Depoimentos */}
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
              O que os pais dizem
            </h2>
            <p className="text-xl text-blue-grey">
              Depoimentos de famílias que confiam no nosso trabalho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-grey mb-4">
                  "Minha filha sempre teve medo de dentista, mas com a Dra. Ingrid 
                  ela fica animada para as consultas! O atendimento é excepcional."
                </p>
                <div className="text-sm font-semibold text-brand-text">
                  - Maria Silva
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-grey mb-4">
                  "Profissional incrível! Transformou a experiência odontológica 
                  do meu filho em algo divertido. Recomendo de olhos fechados!"
                </p>
                <div className="text-sm font-semibold text-brand-text">
                  - João Santos
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="text-blue-grey mb-4">
                  "Desde o pré-natal odontológico até agora, sempre um atendimento 
                  carinhoso e profissional. Meu bebê se sente seguro aqui."
                </p>
                <div className="text-sm font-semibold text-brand-text">
                  - Ana Costa
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
