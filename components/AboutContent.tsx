'use client'

import { FaHeart, FaEye, FaCheckCircle, FaHandshake, FaShieldAlt, FaLightbulb, FaUsers, FaTrophy, FaBullseye } from 'react-icons/fa'

const values = [
  {
    icon: FaTrophy,
    title: 'Meritocracia',
  },
  {
    icon: FaUsers,
    title: 'Foco em pessoas',
  },
  {
    icon: FaShieldAlt,
    title: 'Segurança',
  },
  {
    icon: FaHandshake,
    title: 'Dedicação ao cliente',
  },
  {
    icon: FaLightbulb,
    title: 'Busca constante pela eficiência',
  },
  {
    icon: FaCheckCircle,
    title: 'Excelência nos resultados',
  },
]

export default function AboutContent() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              Quem Somos
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-primary leading-relaxed mb-6 text-base md:text-lg">
              A D&apos;MABE é uma empresa especializada na <strong>gestão e administração de benefícios corporativos</strong>, atuando com foco na eficiência, organização e qualidade dos serviços prestados aos seus clientes.
            </p>
            
            <p className="text-primary leading-relaxed mb-6 text-base md:text-lg">
              Nosso compromisso é oferecer <strong>soluções completas e personalizadas</strong>, facilitando o acesso a benefícios importantes para os trabalhadores, ao mesmo tempo em que garantimos tranquilidade, controle e otimização para as entidades contratantes.
            </p>
          </div>

          {/* Para Quem Trabalhamos */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 text-center">
              Para Quem Trabalhamos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-beige border-2 border-primary/20 rounded-xl p-8">
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-4">
                  Sindicatos
                </h3>
                <p className="text-primary text-base md:text-lg leading-relaxed">
                  Nossa principal base de atuação, auxiliando na administração dos benefícios oferecidos aos representados.
                </p>
              </div>
              <div className="bg-beige border-2 border-primary/20 rounded-xl p-8">
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-4">
                  Empresas
                </h3>
                <p className="text-primary text-base md:text-lg leading-relaxed">
                  Firmamos contratos com organizações que desejam oferecer benefícios aos seus colaboradores de forma segura e sem burocracia.
                </p>
              </div>
            </div>
          </div>

          {/* Missão, Visão e Valores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Visão */}
            <div className="bg-beige border-2 border-primary/20 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <FaEye className="text-primary text-3xl mr-4" />
                <h2 className="text-2xl md:text-3xl font-bold text-primary">Visão</h2>
              </div>
              <p className="text-primary text-base md:text-lg leading-relaxed">
                Ser referência nacional em gestão de benefícios inovadores para os trabalhadores e empresas brasileiras.
              </p>
            </div>

            {/* Missão */}
            <div className="bg-beige border-2 border-primary/20 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <FaHeart className="text-primary text-3xl mr-4" />
                <h2 className="text-2xl md:text-3xl font-bold text-primary">Missão</h2>
              </div>
              <p className="text-primary text-base md:text-lg leading-relaxed">
                Gestão moderna com processos inovadores, a fim de oferecer serviços e produtos de qualidade, com responsabilidade social.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div className="bg-primary text-white p-10 rounded-lg mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div key={index} className="text-center">
                    <div className="bg-white/20 p-4 rounded-xl w-fit mx-auto mb-4">
                      <Icon className="text-white text-3xl" />
                    </div>
                    <p className="text-base md:text-lg font-semibold">{value.title}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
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
              <span>Entre em contato conosco</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

