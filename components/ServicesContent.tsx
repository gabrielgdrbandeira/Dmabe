'use client'

import { FaCog, FaHeadset, FaUsers, FaChartLine, FaRocket } from 'react-icons/fa'

const services = [
  {
    icon: FaCog,
    title: 'Gestão de Benefícios Corporativos',
    description: 'Administramos todos os benefícios oferecidos pela sua empresa, garantindo controle, economia e agilidade.',
  },
  {
    icon: FaHeadset,
    title: 'Suporte ao RH',
    description: 'Auxiliamos na rotina do departamento pessoal com orientações, organização de processos e atendimento rápido.',
  },
  {
    icon: FaUsers,
    title: 'Atendimento aos Colaboradores',
    description: 'Suporte humanizado para esclarecer dúvidas, resolver solicitações e garantir a melhor experiência.',
  },
  {
    icon: FaChartLine,
    title: 'Análise e Otimização de Planos',
    description: 'Revisamos contratos e benefícios para reduzir custos e melhorar condições para empresa e colaboradores.',
  },
  {
    icon: FaRocket,
    title: 'Implantação Completa',
    description: 'Processo simples e eficiente para colocar tudo em funcionamento em pouco tempo.',
  },
]

export default function ServicesContent() {
  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Nossos Serviços
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-gray-neutral max-w-2xl mx-auto">
            Soluções completas em gestão de benefícios para sua empresa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-beige border-2 border-primary/20 rounded-xl p-8 hover:shadow-xl hover:border-primary/40 transition-all"
              >
                <div className="bg-primary p-4 rounded-xl w-fit mb-4">
                  <Icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-primary text-sm md:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault()
                    const element = document.getElementById('contato')
                    if (element) {
                      const header = document.querySelector('header')
                      const headerHeight = header ? header.offsetHeight : 120
                      const elementTop = element.getBoundingClientRect().top + window.pageYOffset
                      const offsetPosition = elementTop - headerHeight - 20
                      window.scrollTo({
                        top: Math.max(0, offsetPosition),
                        behavior: 'smooth'
                      })
                      window.history.pushState(null, '', '#contato')
                    }
                  }}
                  className="text-primary hover:text-primary-700 font-semibold text-base md:text-lg inline-flex items-center space-x-2 group cursor-pointer"
                >
                  <span>Solicitar orçamento</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-primary text-base md:text-lg mb-6">
            Precisa de uma gestão de benefícios eficiente e humanizada?
          </p>
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault()
              const element = document.getElementById('contato')
              if (element) {
                const header = document.querySelector('header')
                const headerHeight = header ? header.offsetHeight : 120
                const elementTop = element.getBoundingClientRect().top + window.pageYOffset
                const offsetPosition = elementTop - headerHeight - 20
                window.scrollTo({
                  top: Math.max(0, offsetPosition),
                  behavior: 'smooth'
                })
                window.history.pushState(null, '', '#contato')
              }
            }}
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary-700 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-base md:text-lg cursor-pointer"
          >
            <span>👉 Fale com nossa equipe</span>
          </a>
        </div>
      </div>
    </section>
  )
}

