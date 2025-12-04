'use client'

import { FaCog, FaFileContract, FaUsers, FaLaptop } from 'react-icons/fa'

const advantages = [
  {
    icon: FaCog,
    title: 'Gestão completa de benefícios',
    description: 'Administramos todos os benefícios oferecidos, garantindo controle, organização e eficiência total.',
  },
  {
    icon: FaFileContract,
    title: 'Administração de contratos e cadastros',
    description: 'Cuidamos de toda a documentação, contratos e cadastros necessários para a gestão dos benefícios.',
  },
  {
    icon: FaUsers,
    title: 'Atendimento personalizado aos empregados e representantes',
    description: 'Suporte dedicado e humanizado para empregados e representantes, garantindo a melhor experiência.',
  },
  {
    icon: FaLaptop,
    title: 'Portal próprio de cadastramento',
    description: 'Plataforma exclusiva e intuitiva para facilitar o cadastramento e gestão dos benefícios.',
  },
]

export default function AdvantagesContent() {
  return (
    <section id="vantagens" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Benefícios de ter um parceiro como a D&apos;MABE
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-gray-neutral max-w-2xl mx-auto">
            Conheça os principais benefícios de contar com a D&apos;MABE na gestão dos benefícios da sua empresa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon
            return (
              <div
                key={index}
                className="bg-beige border-2 border-primary/20 rounded-xl p-8 hover:shadow-xl hover:border-primary/40 transition-all"
              >
                <div className="bg-primary p-4 rounded-xl w-fit mb-4">
                  <Icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                  {advantage.title}
                </h3>
                <p className="text-primary text-sm md:text-base leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-primary text-base md:text-lg mb-6">
            Quer conhecer mais sobre nossos diferenciais?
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
            <span>👉 Entre em contato</span>
          </a>
        </div>
      </div>
    </section>
  )
}

