"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle, Users, Award, Clock, Settings, Droplets, Phone, Mail } from "lucide-react"
import CoverageMap from "../../components/coverage-map"

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-light to-white">
      {/* Header */}
      <header className="bg-dark text-white py-8 shadow-xl">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center text-primary-extralight hover:text-white transition-colors duration-300 group"
              >
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                Voltar ao Início
              </Link>
            </div>
            <Image
              src="/logo-devora.png"
              alt="Devora"
              width={120}
              height={60}
              className="w-[120px] h-[40px] drop-shadow-2xl hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
      </header>

      {/* Quem Somos Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-float-in">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-dark mb-6 flex items-center">
                <Users className="w-8 h-8 text-primary mr-4" />
                Quem Somos
              </h2>
              <p className="text-lg text-dark/80 font-light leading-relaxed mb-6">
                A Devora é uma empresa idealizada e criada por Joao Victor Furlanette e Gabriel Santos Furlanette, 
                especializada em criação de sites. Trabalhamos com negócios de todos os segmentos,
                transformando a presença digital em uma ferramenta de crescimento.
              </p>
              <p className="text-lg text-dark/80 font-light leading-relaxed mb-6">
                Acreditamos que todo negócio merece um site profissional: rápido, bonito e que converta visitantes em clientes.
                Nossa missão é criar sites que representem sua marca e gerem resultados reais.
              </p>
            </div>

            <div className="animate-float-in" style={{ animationDelay: "200ms" }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform group-hover:-rotate-1 transition-transform duration-500">
                  <Image
                    src="/images/quemsomos.gif"
                    alt="Equipe Devora"
                    width={600}
                    height={400}
                    className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Experiência Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2 animate-float-in">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-dark mb-6 flex items-center">
                <Award className="w-8 h-8 text-primary mr-4" />
                Nossa Experiência
              </h2>
              <p className="text-lg text-dark/80 font-light leading-relaxed mb-6">
                Desenvolvemos sites institucionais, landing pages e e-commerces para empresas de diversos setores.
                Cada projeto é único: entendemos seu negócio e criamos a solução digital que combina com sua marca.
              </p>
              <p className="text-lg text-dark/80 font-light leading-relaxed mb-8">
                Trabalhamos com tecnologia atual, design exclusivo e foco em resultados. Seu site rápido, responsivo e preparado para converter.
              </p>

              {/* Estatísticas */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">+50</div>
                  <div className="text-dark/70 font-light">Sites Entregues</div>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <div className="text-dark/70 font-light">Responsivos</div>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">SEO</div>
                  <div className="text-dark/70 font-light">Otimizados</div>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">Suporte</div>
                  <div className="text-dark/70 font-light">Pós-entrega</div>
                </div>
              </div>
            </div>

            <div className="lg:order-1 animate-float-in" style={{ animationDelay: "200ms" }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform group-hover:rotate-1 transition-transform duration-500">
                  <Image
                    src="/images/sites.gif"
                    alt="Experiência Devora"
                    width={600}
                    height={400}
                    className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Por Que Ter um Site Section */}
      <section className="bg-light py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-dark mb-6 flex items-center justify-center">
              <Droplets className="w-8 h-8 text-primary mr-4" />
              Por Que Ter um Site Profissional?
            </h2>
            <p className="text-lg text-dark/80 font-light leading-relaxed max-w-3xl mx-auto">
              Hoje, sua presença na internet é parte fundamental do negócio. Um site bem feito:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in">
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Gera credibilidade</h3>
              </div>
              <p className="text-dark/70 font-light">
                Clientes e parceiros buscam sua empresa na internet. Um site profissional transmite confiança e seriedade.
              </p>
            </div>

            <div
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in"
              style={{ animationDelay: "200ms" }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Atrai e converte leads</h3>
              </div>
              <p className="text-dark/70 font-light">
                Com boa estrutura e chamadas claras, seu site vira canal de contato e de vendas 24 horas.
              </p>
            </div>

            <div
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in"
              style={{ animationDelay: "400ms" }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Funciona no celular</h3>
              </div>
              <p className="text-dark/70 font-light">
                Sites responsivos se adaptam a qualquer tela. A maioria das buscas hoje é feita pelo smartphone.
              </p>
            </div>

            <div
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in"
              style={{ animationDelay: "600ms" }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Aparece no Google</h3>
              </div>
              <p className="text-dark/70 font-light">
                Desenvolvemos com boas práticas de SEO para seu site ser encontrado por quem procura o que você oferece.
              </p>
            </div>

            <div
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in md:col-span-2 lg:col-span-1"
              style={{ animationDelay: "800ms" }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Investimento que se paga</h3>
              </div>
              <p className="text-dark/70 font-light">
                Um site bem feito gera contatos e vendas. O retorno costuma superar o investimento.
              </p>
            </div>

              <div
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 animate-float-in md:col-span-2 lg:col-span-1"
              style={{ animationDelay: "800ms" }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <h3 className="text-xl font-light text-dark">Velocidade de entrega</h3>
              </div>
              <p className="text-dark/70 font-light">
                Nós da Devora, focamos em entregar projetos de qualidade dentro dos prazos estabelecidos.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* O Que Oferecemos Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-dark mb-6 flex items-center justify-center">
              <Settings className="w-8 h-8 text-primary mr-4" />O Que Oferecemos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6 py-4 animate-float-in">
                <h3 className="text-xl font-light text-dark mb-3">Projeto sob medida</h3>
                <p className="text-dark/70 font-light">
                  Cada site é único. Entendemos seu negócio, público e objetivos para criar a solução digital que combina com sua marca.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6 py-4 animate-float-in" style={{ animationDelay: "200ms" }}>
                <h3 className="text-xl font-light text-dark mb-3">Design exclusivo</h3>
                <p className="text-dark/70 font-light">
                  Evitamos templates genéricos. Desenvolvemos layout e identidade visual alinhados ao que você precisa.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6 py-4 animate-float-in" style={{ animationDelay: "400ms" }}>
                <h3 className="text-xl font-light text-dark mb-3">Tecnologia atual</h3>
                <p className="text-dark/70 font-light">
                  Sites rápidos, seguros e responsivos, com boa base para SEO e futuras melhorias.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div
                className="border-l-4 border-secondary pl-6 py-4 animate-float-in"
                style={{ animationDelay: "600ms" }}
              >
                <h3 className="text-xl font-light text-dark mb-3">Do briefing à publicação</h3>
                <p className="text-dark/70 font-light">
                  Acompanhamos todo o processo: estratégia, conteúdo, design, desenvolvimento e colocação no ar.
                </p>
              </div>

              <div
                className="border-l-4 border-secondary pl-6 py-4 animate-float-in"
                style={{ animationDelay: "800ms" }}
              >
                <h3 className="text-xl font-light text-dark mb-3">Suporte pós-entrega</h3>
                <p className="text-dark/70 font-light">
                  Após o site no ar, orientamos sobre uso, atualizações e manutenção para você aproveitar ao máximo.
                </p>
              </div>

              <div className="bg-primary/5 rounded-lg p-6 animate-float-in" style={{ animationDelay: "1000ms" }}>
                <h4 className="text-lg font-light text-primary mb-3">Nossa Promessa</h4>
                <p className="text-dark/80 font-light italic">
                  "Seu site não é só uma página na internet – é a porta de entrada do seu negócio."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O que você pode esperar Section */}
      <section className="bg-dark py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6 flex items-center justify-center">
              <Clock className="w-8 h-8 text-primary-extralight mr-4" />O que você pode esperar
            </h2>
            <p className="text-xl text-white/80 font-light leading-relaxed max-w-3xl mx-auto mb-8">
              Cada projeto é tratado com cuidado. Oferecemos transparência, prazos claros e um site que você pode usar com confiança.
            </p>
            <p className="text-lg text-white/70 font-light mb-12">Quando você escolhe a Devora, está escolhendo:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center animate-float-in">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">+50</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Sites Entregues</h3>
              <p className="text-white/70 font-light">Projetos de diversos segmentos</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "200ms" }}>
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary-extralight" />
              </div>
              <h3 className="text-xl font-light text-white mb-2">Tecnologia Atual</h3>
              <p className="text-white/70 font-light">Sites rápidos e responsivos</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "400ms" }}>
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-extralight" />
              </div>
              <h3 className="text-xl font-light text-white mb-2">Atendimento Direto</h3>
              <p className="text-white/70 font-light">Comunicação clara e objetiva</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "600ms" }}>
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-extralight" />
              </div>
              <h3 className="text-xl font-light text-white mb-2">Compromisso com Resultados</h3>
              <p className="text-white/70 font-light">Seu sucesso é nosso sucesso</p>
            </div>

            <div
              className="text-center animate-float-in md:col-span-2 lg:col-span-1"
              style={{ animationDelay: "800ms" }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-lg font-bold text-primary-extralight">Brasil</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Atendimento Nacional</h3>
              <p className="text-white/70 font-light">Projetos em todo o país</p>
            </div>

            <div
              className="text-center animate-float-in md:col-span-2 lg:col-span-1"
              style={{ animationDelay: "800ms" }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-lg font-bold text-primary-extralight">Experiência</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Experiência é o que não nos falta!</h3>
              <p className="text-white/70 font-light">Nossa equipe tem anos de experiência no mercado</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary"></div>
        <div className="absolute inset-0 opacity-20">
          <Image
            src="images/fundopreto.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6 animate-float-in">
              Vamos Conversar?
            </h2>
            <p
              className="text-xl text-white/90 mb-6 max-w-3xl mx-auto font-light animate-float-in"
              style={{ animationDelay: "200ms" }}
            >
              Cada negócio é único. Queremos entender o seu para criar o site ideal.
            </p>
            <p
              className="text-lg text-white/80 mb-8 max-w-2xl mx-auto font-light animate-float-in"
              style={{ animationDelay: "400ms" }}
            >
              Fale conosco por WhatsApp ou e-mail. Respondemos rápido e enviamos uma proposta sem compromisso.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-float-in"
              style={{ animationDelay: "600ms" }}
            >
              <Link
                href="https://wa.me/5544988313191"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 rounded-full bg-white text-primary hover:shadow-2xl transition-all duration-500 hover:scale-105 font-light tracking-wider group"
              >
                <Phone className="w-5 h-5 mr-2" />
                Falar no WhatsApp
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link
                href="mailto:contato@devora.com.br"
                className="inline-flex items-center px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-500 font-light tracking-wider group"
              >
                <Mail className="w-5 h-5 mr-2" />
                Enviar E-mail
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            <p className="text-lg font-medium text-white/90 mb-4 animate-float-in" style={{ animationDelay: "800ms" }}>
              Um site profissional não é custo – é investimento que gera contatos e vendas.
            </p>

            <p className="text-sm text-white/80 font-light animate-float-in" style={{ animationDelay: "1000ms" }}>
              Devora – criação de sites e soluções digitais para sua marca.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
