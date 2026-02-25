'use client'

import Link from 'next/link'
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa'
import Image from 'next/image'

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const id = href.substring(1)
      const element = document.getElementById(id)
      if (element) {
        const header = document.querySelector('header')
        const headerHeight = header ? header.offsetHeight : 120
        const elementTop = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementTop - headerHeight - 20
        
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        })
        window.history.pushState(null, '', href)
      }
    } else if (href === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.pushState(null, '', '/')
    }
  }

  const footerLinks = [
    { name: 'Home', href: '/' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#vantagens' },
    { name: 'Contato', href: '#contato' },
  ]

  return (
    <footer className="bg-primary text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="relative w-32 h-22 mb-4">
              <Image
                src="/6.png"
                alt="DMABE Logo"
                fill
                className="object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
            </div>
            <p className="text-sm md:text-base mb-4">
              Gestão de Benefícios Empresariais
            </p>
            <a
              href="https://wa.me/553135174444"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              <FaWhatsapp />
              <span>Chamar no WhatsApp</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-white font-semibold text-base md:text-lg mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm md:text-base">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  {link.href === '/' || link.href.startsWith('#') ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-base md:text-lg mb-4">Contato</h4>
            <ul className="space-y-2 text-sm md:text-base">
              <li>
                <p className="text-gray-neutral">Telefone:</p>
                <a href="tel:3135174444" className="hover:text-white transition-colors">
                  (31) 3517-4444
                </a>
              </li>
              <li>
                <p className="text-gray-neutral">WhatsApp:</p>
                <a href="https://wa.me/553135174444" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  (31) 3517-4444
                </a>
                <br />
                <a href="https://wa.me/5531995852423" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  (31) 99585-2423
                </a>
              </li>
              <li>
                <p className="text-gray-neutral">Endereço:</p>
                <p className="text-sm">
                  Rua dos Timbiras, 2072 - Salas 901/902<br />
                  Lourdes - Belo Horizonte/MG<br />
                  CEP: 30140-069
                </p>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-semibold text-base md:text-lg mb-4">Redes Sociais</h4>
            <div className="flex space-x-3 mb-6">
              <a
                href="https://www.instagram.com/dmabe_gestaodebeneficios?igsh=MWZ6eHA3djY2dWpiYw=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white p-3 rounded-lg hover:bg-primary-700 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href="https://www.facebook.com/share/1AFPk8rELR/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook className="text-lg" />
              </a>
              <a
                href="https://wa.me/553135174444"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-600 pt-8 text-center text-sm md:text-base">
          <p className="mb-2">
            DMABE - ADMINISTRADORA, GESTÃO E COBRANÇA EMPRESARIAL DE BENEFÍCIOS LTDA
          </p>
          <p className="mb-2">
            CNPJ: 26.822.241/0001-00
          </p>
          <p>
            © {new Date().getFullYear()} D&apos;MABE Gestão de Benefícios — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

