"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Settings, Droplets, Wrench, Zap, Eye, CheckCircle, Phone, Mail, ArrowRight } from "lucide-react"

export default function ServicosPage() {
  const services = [
    {
      icon: Settings,
      title: "Site Institucional",
      description: "Site profissional para sua empresa com várias páginas, formulário de contato e integrações.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-06-16%20%C3%A0%28s%29%2020.16.46_0fffe543.jpg-oT4lk6LBvp0BAa4cc01H8iq2W3jHju.jpeg",
      features: [
        "Design exclusivo e responsivo",
        "Páginas: Início, Sobre, Serviços, Contato",
        "Formulário de contato integrado",
        "Otimizado para Google (SEO)",
        "Painel para atualizar textos e imagens",
        "Suporte pós-entrega",
      ],
      benefits: "Presença digital profissional que gera credibilidade e contatos",
    },
    {
      icon: Eye,
      title: "Landing Page",
      description: "Página única de alta conversão para campanhas, lançamentos e captação de leads.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-06-16%20%C3%A0%28s%29%2020.16.47_f8e738a7.jpg-xeYMa4Eg0cEOplbUOBedkIRMquo7Wp.jpeg",
      features: [
        "Layout focado em conversão",
        "Formulário ou botão de ação em destaque",
        "Rápida e leve",
        "Integração com WhatsApp e e-mail",
        "Ideal para anúncios e redes sociais",
        "Entrega em poucos dias",
      ],
      benefits: "Converte visitantes em leads com mensagem e design alinhados à campanha",
    },
    {
      icon: Droplets,
      title: "E-commerce",
      description: "Loja virtual completa com catálogo de produtos, carrinho, pagamento e gestão de pedidos.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-06-16%20%C3%A0%28s%29%2020.16.47_c2e9d4d0.jpg-C1T253bZSwMWZ8MuCBSW0KhQSVNDuA.jpeg",
      features: [
        "Catálogo de produtos com fotos e descrições",
        "Carrinho de compras",
        "Integração com gateways de pagamento",
        "Área administrativa para pedidos",
        "Site responsivo (celular e desktop)",
        "Suporte à configuração inicial",
      ],
      benefits: "Venda online 24 horas com experiência de compra profissional",
    },
    {
      icon: Wrench,
      title: "Identidade Visual",
      description: "Logo, paleta de cores e elementos visuais para sua marca, alinhados ao site.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-06-16%20%C3%A0%28s%29%2020.16.47_7bb06c7d.jpg-i5LVloFj3KLAdCp7D1xO0WiwkQDj07.jpeg",
      features: [
        "Criação ou refinamento de logo",
        "Definição de cores e tipografia",
        "Manual de uso da marca (opcional)",
        "Arquivos em alta resolução",
        "Consistência em site e redes sociais",
        "Entrega em formatos digitais",
      ],
      benefits: "Marca coesa e reconhecível em site, redes e materiais",
    },
    {
      icon: Zap,
      title: "Manutenção de Sites",
      description: "Atualizações de conteúdo, ajustes, segurança e melhorias no seu site já publicado.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-06-16%20%C3%A0%28s%29%2020.16.47_b353c1bb.jpg-rVwOAY8exbDMjq9GLdgAeMFJbuRYKI.jpeg",
      features: [
        "Atualização de textos e imagens",
        "Correção de links e formulários",
        "Backup e segurança",
        "Pequenas alterações de layout",
        "Suporte por e-mail ou WhatsApp",
        "Planos mensais ou avulsos",
      ],
      benefits: "Site sempre atualizado e funcionando sem você precisar mexer em código",
    },
  ]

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

      {/* Services Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center animate-float-in`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Image Side */}
                <div className="lg:w-1/2 w-full">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform group-hover:-rotate-1 transition-transform duration-500">
                      {service.title === "Landing Page" ? (
                        <img
                          src={"/gif-site%20.gif"}
                          alt={service.title}
                          width={600}
                          height={400}
                          className="w-full h-96 sm:h-[32rem] object-contain group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={600}
                          height={400}
                          className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute top-4 left-4">
                        <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
                          <service.icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 w-full">
                  <div className="max-w-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-primary-extralight font-light text-sm tracking-wider uppercase">
                        Serviço Especializado
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extralight text-dark mb-4">{service.title}</h3>

                    <p className="text-lg text-dark/70 font-light leading-relaxed mb-6">{service.description}</p>

                    <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 mb-6">
                      <h4 className="text-lg font-light text-dark mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 text-primary-extralight mr-2" />O que está incluído:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start">
                            <CheckCircle className="w-4 h-4 text-primary-extralight mr-2 mt-1 flex-shrink-0" />
                            <span className="text-dark/80 font-light text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4 mb-6">
                      <p className="text-primary font-light">
                        <strong>Benefício:</strong> {service.benefits}
                      </p>
                    </div>

                    <Link
                      href="https://wa.me/5549999117406"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-glow transition-all duration-500 hover:scale-105 font-light tracking-wider group"
                    >
                      Solicitar Este Serviço
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-dark py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6">
              Por Que Escolher a <span className="text-primary-extralight">Devora</span>?
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light">
              Design exclusivo, tecnologia atual e compromisso com o resultado do seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-float-in">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-extralight">+50</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Sites Entregues</h3>
              <p className="text-white/70 font-extralight">Projetos de diversos segmentos</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "200ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">100%</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Responsivos</h3>
              <p className="text-white/70 font-extralight">Sites que funcionam em celular e desktop</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "400ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">SEO</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Otimizados</h3>
              <p className="text-white/70 font-extralight">Preparados para aparecer no Google</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "600ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">Suporte</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Pós-entrega</h3>
              <p className="text-white/70 font-extralight">Orientação e suporte após o site no ar</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary"></div>
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/fundopreto.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6 animate-float-in">
              Pronto para Ter Seu Site?
            </h2>
            <p
              className="text-xl text-white/90 mb-8 max-w-2xl mx-auto font-light animate-float-in"
              style={{ animationDelay: "200ms" }}
            >
              Fale com a Devora e receba uma proposta sem compromisso. Vamos criar o site que sua marca merece.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-float-in"
              style={{ animationDelay: "400ms" }}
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

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="animate-float-in" style={{ animationDelay: "600ms" }}>
                <div className="text-2xl font-bold text-white mb-2">Consulta Gratuita</div>
                <div className="text-white/80 font-light">Avaliação sem compromisso</div>
              </div>
              <div className="animate-float-in" style={{ animationDelay: "700ms" }}>
                <div className="text-2xl font-bold text-white mb-2">Orçamento Rápido</div>
                <div className="text-white/80 font-light">Resposta em até 24h</div>
              </div>
              <div className="animate-float-in" style={{ animationDelay: "800ms" }}>
                <div className="text-2xl font-bold text-white mb-2">Garantia Total</div>
                <div className="text-white/80 font-light">Satisfação garantida</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
