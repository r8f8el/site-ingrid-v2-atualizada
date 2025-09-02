"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Galeria() {
  const fotos = [
    {
      src: "/images/fotos/dra-ingrid-minnie.jpg",
      titulo: "Dra. Ingrid com paciente especial",
      descricao: "",
      alt: "Dra. Ingrid com paciente usando óculos da Minnie"
    },
    {
      src: "/images/fotos/dra-ingrid-bebe-crianca.jpg",
      titulo: "Cuidado desde os primeiros anos",
      descricao: "",
      alt: "Dra. Ingrid com bebê e criança"
    },
    {
      src: "/images/fotos/dra-ingrid-boneco-azul.jpg",
      titulo: "Atendimento lúdico",
      descricao: "",
      alt: "Dra. Ingrid com boneco azul durante atendimento"
    },
    {
      src: "/images/fotos/resultado-antes-depois.jpg",
      titulo: "Resultados incríveis",
      descricao: "",
      alt: "Resultado antes e depois do tratamento"
    },
    {
      src: "/images/fotos/crianca-avental-stitch.jpg",
      titulo: "Pequenos pacientes felizes",
      descricao: "",
      alt: "Criança usando avental do Stitch"
    },
    {
      src: "/images/fotos/Capdturar.PNG",
      titulo: "Momentos especiais",
      descricao: "",
      alt: "Momento especial capturado no consultório"
    },
    {
      src: "/images/fotos/Captuvvvrar.PNG",
      titulo: "Cuidado personalizado",
      descricao: "",
      alt: "Atendimento personalizado e cuidadoso"
    },
    {
      src: "/images/fotos/cc.PNG",
      titulo: "Ambiente acolhedor",
      descricao: "",
      alt: "Ambiente especialmente preparado para crianças"
    },
    {
      src: "/images/fotos/Imagem do WhatsApp de 2025-08-31 à(s) 13.30.38_04045217.jpg",
      titulo: "Paciente de Frenectomia",
      descricao: "",
      alt: "Paciente de Frenectomia"
    }
  ]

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
            Galeria de Sorrisos
          </motion.h1>
          <motion.p 
            className="text-xl text-blue-grey max-w-2xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Momentos especiais registrados em nosso consultório. 
            Veja como transformamos cada visita em uma experiência única e divertida.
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
                Faça parte da nossa galeria
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Grid de Fotos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fotos.map((foto, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <CardContent className="p-0">
                    <div className="aspect-square relative overflow-hidden">
                      <Image
                        src={foto.src}
                        alt={foto.alt}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-lg font-semibold mb-2">
                          {foto.titulo}
                        </h3>
                        {foto.descricao && (
                          <p className="text-sm opacity-90">
                            {foto.descricao}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Depoimentos Visuais */}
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
              O que as imagens não mostram
            </h2>
            <p className="text-xl text-blue-grey">
              Mas que nossos pacientes sentem a cada visita
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-purple-mauve/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">😊</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Confiança
                  </h3>
                  <p className="text-blue-grey">
                    Cada criança sai daqui mais confiante e sem medo do dentista.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-blue-light/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🎓</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Aprendizado
                  </h3>
                  <p className="text-blue-grey">
                    Educação em saúde bucal de forma lúdica e divertida.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start space-x-4"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-cream/50 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">💝</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    Carinho
                  </h3>
                  <p className="text-blue-grey">
                    Atendimento humanizado que faz toda a diferença.
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="bg-lilac-light/20 rounded-3xl p-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-9xl mb-6">📸</div>
                <h3 className="text-xl font-bold text-brand-text mb-4">
                  Sua foto aqui!
                </h3>
                <p className="text-blue-grey mb-6">
                  Faça parte da nossa galeria de sorrisos saudáveis e momentos especiais.
                </p>
                <Button 
                  asChild
                  className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
                >
                  <Link href="https://api.whatsapp.com/send/?phone=64992414928&text=Olá%2C+Dra.+Ingrid%21+Gostaria+de+agendar+uma+consulta.&type=phone_number&app_absent=0">
                    Agendar Consulta
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}