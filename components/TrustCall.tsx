'use client'

import { FaCheckCircle } from 'react-icons/fa'

export default function TrustCall() {
  return (
    <section className="py-20 bg-beige">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-base md:text-lg lg:text-xl text-primary mb-8 leading-relaxed">
            Somos especialistas em gestão de benefícios e ajudamos empresas a simplificar rotinas, aumentar a eficiência e fortalecer o relacionamento com seus colaboradores.
          </p>
          <a
            href="#sobre"
            onClick={(e) => {
              e.preventDefault()
              const element = document.getElementById('sobre')
              if (element) {
                const header = document.querySelector('header')
                const headerHeight = header ? header.offsetHeight : 120
                const elementTop = element.getBoundingClientRect().top + window.pageYOffset
                const offsetPosition = elementTop - headerHeight - 20
                window.scrollTo({
                  top: Math.max(0, offsetPosition),
                  behavior: 'smooth'
                })
                window.history.pushState(null, '', '#sobre')
              }
            }}
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary-700 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-base md:text-lg cursor-pointer"
          >
            <FaCheckCircle className="text-lg" />
            <span>✔ Quero saber mais</span>
          </a>
        </div>
      </div>
    </section>
  )
}

