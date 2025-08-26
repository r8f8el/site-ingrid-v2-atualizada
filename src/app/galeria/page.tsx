import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function Galeria() {
  const fotos = [
    {
      titulo: "Dra. Ingrid com paciente especial",
      descricao: "Momento divertido com óculos da Minnie Mouse",
      emoji: "👩‍⚕️👧"
    },
    {
      titulo: "Ambiente acolhedor",
      descricao: "Consultório pensado especialmente para crianças",
      emoji: "🏥🎨"
    },
    {
      titulo: "Atendimento lúdico",
      descricao: "Transformando a consulta em brincadeira",
      emoji: "🎭😊"
    },
    {
      titulo: "Resultado incrível",
      descricao: "Antes e depois de um tratamento bem-sucedido",
      emoji: "✨🦷"
    },
    {
      titulo: "Pequenos pacientes felizes",
      descricao: "Crianças se divertindo durante o atendimento",
      emoji: "😄🎉"
    },
    {
      titulo: "Primeira consulta",
      descricao: "Bebês recebendo seus primeiros cuidados",
      emoji: "👶💕"
    },
    {
      titulo: "Educação em saúde",
      descricao: "Ensinando a importância da higiene bucal",
      emoji: "🦷📚"
    },
    {
      titulo: "Ambiente Disney",
      descricao: "Decoração temática que encanta as crianças",
      emoji: "🏰✨"
    },
    {
      titulo: "Equipe especializada",
      descricao: "Profissionais dedicados ao cuidado infantil",
      emoji: "👩‍⚕️❤️"
    },
    {
      titulo: "Momentos especiais",
      descricao: "Registros únicos de experiências positivas",
      emoji: "📸💫"
    },
    {
      titulo: "Sorrisos saudáveis",
      descricao: "O resultado do nosso trabalho: crianças felizes",
      emoji: "😁🌟"
    },
    {
      titulo: "Prevenção em ação",
      descricao: "Orientações práticas para toda a família",
      emoji: "🛡️👨‍👩‍👧‍👦"
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-lilac-light/20 via-blue-light/10 to-cream/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-text mb-6">
            Galeria de Sorrisos
          </h1>
          <p className="text-xl text-blue-grey max-w-2xl mx-auto leading-relaxed mb-8">
            Momentos especiais registrados em nosso consultório. 
            Veja como transformamos cada visita em uma experiência única e divertida.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-purple-mauve hover:bg-purple-mauve/90 text-white"
          >
            <Link href="https://wa.me/5564999999999?text=Ol%C3%A1%2C%20Dra.%20Ingrid%21%20Gostaria%20de%20agendar%20uma%20consulta.">
              Faça parte da nossa galeria
            </Link>
          </Button>
        </div>
      </section>

      {/* Grid de Fotos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fotos.map((foto, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-0">
                  <div className="aspect-square bg-gradient-to-br from-lilac-light/30 via-blue-light/20 to-cream/30 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">
                        {foto.emoji}
                      </div>
                      <h3 className="text-lg font-semibold text-brand-text mb-2 px-4">
                        {foto.titulo}
                      </h3>
                      <p className="text-blue-grey text-sm px-4">
                        {foto.descricao}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seção dos Destaques */}
      <section className="py-20 bg-lilac-light/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              Momentos Únicos
            </h2>
            <p className="text-xl text-blue-grey max-w-2xl mx-auto">
              Cada foto conta uma história de cuidado, carinho e transformação
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Destaque 1 */}
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-purple-mauve/20 to-blue-light/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-8xl mb-4">👩‍⚕️👧🕶️</div>
                    <h3 className="text-xl font-bold text-brand-text mb-3">
                      Diversão Garantida
                    </h3>
                    <p className="text-blue-grey">
                      A Dra. Ingrid com uma pequena paciente usando óculos da Minnie. 
                      Momentos como este mostram como tornamos cada consulta especial.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Destaque 2 */}
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-blue-light/20 to-cream/30 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-8xl mb-4">🦷✨</div>
                    <h3 className="text-xl font-bold text-brand-text mb-3">
                      Resultados Incríveis
                    </h3>
                    <p className="text-blue-grey">
                      Antes e depois de tratamentos que transformam sorrisos. 
                      Cada resultado é uma conquista compartilhada.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Destaque 3 */}
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-cream/30 to-lilac-light/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-8xl mb-4">👶💕</div>
                    <h3 className="text-xl font-bold text-brand-text mb-3">
                      Do Bebê ao Adolescente
                    </h3>
                    <p className="text-blue-grey">
                      Acompanhamos cada fase do crescimento, 
                      desde os primeiros dentinhos até a adolescência.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Seção de Depoimentos Visuais */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              O que as imagens não mostram
            </h2>
            <p className="text-xl text-blue-grey">
              Mas que nossos pacientes sentem a cada visita
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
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
              </div>

              <div className="flex items-start space-x-4">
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
              </div>

              <div className="flex items-start space-x-4">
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
              </div>
            </div>

            <div className="bg-lilac-light/20 rounded-3xl p-8">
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
                  <Link href="https://wa.me/5564999999999?text=Ol%C3%A1%2C%20Dra.%20Ingrid%21%20Gostaria%20de%20agendar%20uma%20consulta.">
                    Agendar Consulta
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}