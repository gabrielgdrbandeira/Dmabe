'use client'

import { FaCog, FaHeadset, FaChartLine, FaRocket } from 'react-icons/fa'

const services = [
  {
    icon: FaCog,
    title: 'Administração Completa dos Benefícios',
    description: 'Cuidamos de toda a gestão para que sua empresa tenha mais organização e controle.',
  },
  {
    icon: FaHeadset,
    title: 'Suporte ao RH e aos Colaboradores',
    description: 'Atendimento humanizado, rápido e eficiente para facilitar o dia a dia da sua equipe.',
  },
  {
    icon: FaChartLine,
    title: 'Otimização e Redução de Custos',
    description: 'Analisamos e ajustamos planos e contratos para garantir economia e melhores condições.',
  },
  {
    icon: FaRocket,
    title: 'Implantação Ágil e Sem Complicações',
    description: 'Processos claros e simplificados, para você ter resultados desde o primeiro mês.',
  },
]

export default function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-4">
            O que fazemos
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-gray-neutral max-w-2xl mx-auto">
            Soluções inteligentes em gestão de benefícios corporativos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-beige border-2 border-primary/20 rounded-xl p-8 hover:shadow-xl hover:border-primary/40 transition-all text-center"
              >
                <div className="bg-primary p-4 rounded-xl w-fit mx-auto mb-4">
                  <Icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-primary text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


