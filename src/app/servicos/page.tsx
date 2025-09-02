"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Baby, Shield, Circle, Zap, Heart, Smile, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Servicos() {
  const servicos = [
    {
      titulo: "Pré-natal Odontológico",
      descricao: "Orientação especializada para gestantes sobre cuidados bucais durante a gravidez e preparação para a chegada do bebê.",
      icone: <Baby className="w-8 h-8" />,
      detalhes: [
        "Orientações sobre higiene bucal na gravidez",
        "Preparação dos pais para os primeiros cuidados",
        "Prevenção de problemas futuros",
        "Acompanhamento durante toda a gestação"
      ],
      cor: "purple-mauve"
    },
    {
      titulo: "A Primeira Consulta do Bebê",
      descricao: "Atendimento especializado para bebês, com foco na adaptação e orientação aos pais sobre os primeiros cuidados bucais.",
      icone: <Heart className="w-8 h-8" />,
      detalhes: [
        "Exame bucal do bebê",
        "Orientações sobre alimentação",
        "Quando iniciar a higiene bucal",
        "Prevenção de cárie precoce"
      ],
      cor: "blue-light"
    },
    {
      titulo: "Prevenção e Profilaxia",
      descricao: "Limpeza profissional e aplicação de flúor, junto com orientações educativas sobre higiene bucal adequada.",
      icone: <Shield className="w-8 h-8" />,
      detalhes: [
        "Limpeza profissional dos dentes",
        "Aplicação de flúor",
        "Orientação de escovação",
        "Educação em saúde bucal"
      ],
      cor: "blue-grey"
    },
    {
      titulo: "Tratamento de Cáries",
      descricao: "Restaurações em dentes de leite com técnicas modernas e materiais seguros, sempre de forma lúdica e confortável.",
      icone: <Circle className="w-8 h-8" />,
      detalhes: [
        "Restaurações estéticas",
        "Tratamento sem dor",
        "Materiais biocompatíveis",
        "Técnicas minimamente invasivas"
      ],
      cor: "cream"
    },
    {
      titulo: "Urgências Odontológicas",
      descricao: "Atendimento de emergência para traumas, dores e outras situações urgentes com agilidade e cuidado especial.",
      icone: <Zap className="w-8 h-8" />,
      detalhes: [
        "Atendimento de emergência",
        "Tratamento de traumas dentários",
        "Alívio imediato da dor",
        "Cuidado especializado para urgências"
      ],
      cor: "purple-mauve"
    },
    {
      titulo: "Frenectomia",
      descricao: "Procedimento cirúrgico para correção da língua presa (frenulo curto), melhorando a amamentação, fala e deglutição.",
      icone: <Smile className="w-8 h-8" />,
      detalhes: [
        "Avaliação da língua presa",
        "Procedimento rápido e indolor",
        "Melhora na amamentação",
        "Benefícios para fala e deglutição"
      ],
      cor: "blue-light"
    },
    {
      titulo: "Extração",
      descricao: "Remoção de dentes decíduos (dentes de leite) quando clinicamente indicada, com técnica segura e confortável.",
      icone: <Zap className="w-8 h-8" />,
      detalhes: [
        "Indicação clínica criteriosa",
        "Técnica minimamente invasiva",
        "Cuidado com o conforto da criança",
        "Orientações pós-procedimento"
      ],
      cor: "blue-grey"
    },
    {
      titulo: "Tratamento Endodôntico em Dentes Decíduos",
      descricao: "Tratamento de canal em dentes de leite quando clinicamente viável, preservando a função e saúde bucal da criança.",
      icone: <Shield className="w-8 h-8" />,
      detalhes: [
        "Preservação do dente decíduo",
        "Técnica adaptada para dentes de leite",
        "Material biocompatível",
        "Acompanhamento especializado"
      ],
      cor: "cream"
    }
  ]

  const getColorClasses = (cor: string) => {
    switch (cor) {
      case 'purple-mauve':
        return 'bg-purple-mauve/10 text-purple-mauve'
      case 'blue-light':
        return 'bg-blue-light/20 text-blue-light'
      case 'blue-grey':
        return 'bg-blue-grey/20 text-blue-grey'
      case 'cream':
        return 'bg-cream/50 text-purple-mauve'
      default:
        return 'bg-purple-mauve/10 text-purple-mauve'
    }
  }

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
            Nossos Serviços
          </motion.h1>
          <motion.p 
            className="text-xl text-blue-grey max-w-2xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Cuidado especializado para cada fase do desenvolvimento infantil, 
            sempre com amor, paciência e diversão.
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
                Agendar Consulta
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Lista de Serviços */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicos.map((servico, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getColorClasses(servico.cor)}`}>
                        {servico.icone}
                      </div>
                      <div>
                        <CardTitle className="text-xl text-brand-text">
                          {servico.titulo}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-blue-grey mb-6 leading-relaxed">
                      {servico.descricao}
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-brand-text mb-3">O que inclui:</h4>
                      <ul className="space-y-2">
                        {servico.detalhes.map((detalhe, detailIndex) => (
                          <li key={detailIndex} className="flex items-center text-sm text-blue-grey">
                            <Star className="w-4 h-4 text-yellow-400 mr-2 flex-shrink-0" />
                            {detalhe}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Diferenciais */}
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
              Por que escolher nossos serviços?
            </h2>
            <p className="text-xl text-blue-grey max-w-2xl mx-auto">
              Nossos diferenciais garantem a melhor experiência para seu filho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-20 h-20 bg-purple-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎭</span>
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">
                Atendimento Lúdico
              </h3>
              <p className="text-blue-grey leading-relaxed">
                Transformamos cada procedimento em uma brincadeira educativa, 
                reduzindo ansiedade e criando experiências positivas.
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
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">
                Ambiente Especializado
              </h3>
              <p className="text-blue-grey leading-relaxed">
                Consultório especialmente projetado para crianças, 
                com decoração colorida e equipamentos adaptados.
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
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">
                Cuidado Individualizado
              </h3>
              <p className="text-blue-grey leading-relaxed">
                Cada criança é única e recebe atenção personalizada, 
                respeitando seu ritmo e necessidades específicas.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-brand-text mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Pronto para cuidar do sorriso do seu filho?
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-grey mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Agende uma consulta e veja como tornamos a experiência odontológica 
            divertida e educativa para as crianças.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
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
              <Link href="/contato">
                Ver Localização
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}