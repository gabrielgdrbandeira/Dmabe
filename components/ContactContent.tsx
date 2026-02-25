'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaEnvelope, FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock, FaInstagram, FaFacebook } from 'react-icons/fa'

export default function ContactContent() {
  const router = useRouter()
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('sending')
    setFormMessage('')

    const formData = new FormData(e.currentTarget)
    const data = {
      companyName: formData.get('companyName') as string,
      responsibleName: formData.get('responsibleName') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    }

    try {
      // Determinar URL do endpoint PHP
      // Em produção, será o domínio do site + /mail.php
      // Em desenvolvimento, pode usar um proxy ou configurar manualmente
      const isDevelopment = process.env.NODE_ENV === 'development'
      const phpEndpoint = isDevelopment 
        ? 'http://localhost/mail.php' // Ajuste conforme necessário para desenvolvimento
        : '/mail.php' // Em produção, será relativo ao domínio

      // Se estiver em produção estática, usar URL absoluta
      const endpoint = typeof window !== 'undefined' && window.location.origin 
        ? `${window.location.origin}/mail.php`
        : phpEndpoint

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Erro ao enviar mensagem')
      }

      // Redirecionar para página de obrigado
      router.push('/obrigado')
    } catch (error) {
      setFormStatus('error')
      setFormMessage(
        error instanceof Error 
          ? error.message 
          : 'Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato pelo WhatsApp: (31) 3517-4444'
      )
    }
  }
  
  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Entre em Contato
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-base md:text-lg text-gray-neutral max-w-2xl mx-auto">
            Estamos prontos para atender sua empresa.
          </p>
        </div>

        {/* Localização */}
        <div className="mb-16 max-w-4xl mx-auto">
          <h3 className="text-xl md:text-2xl font-bold text-primary mb-6 text-center">
            Localização
          </h3>
          <div className="bg-beige rounded-lg p-8 mb-6">
            <div className="flex items-start space-x-4 mb-4">
              <FaMapMarkerAlt className="text-primary text-2xl mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-primary text-base md:text-lg mb-2">Nossa sede</p>
                <p className="text-gray-neutral text-sm md:text-base">
                  Rua dos Timbiras, 2072 - Salas 901/902<br />
                  Lourdes - Belo Horizonte/MG<br />
                  CEP: 30140-069
                </p>
              </div>
            </div>
          </div>
          <div className="bg-beige rounded-lg h-64 md:h-96 border-2 border-primary/20 overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Rua+dos+Timbiras,+2072,+Lourdes,+Belo+Horizonte+-+MG,+30140-069&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da DMABE - Rua dos Timbiras, 2072, Lourdes, Belo Horizonte - MG"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 flex flex-col">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <FaPhone className="text-primary text-xl mt-1" />
                  <div>
                    <p className="font-semibold text-primary text-base md:text-lg">Telefone</p>
                    <a
                      href="tel:3135174444"
                      className="text-primary hover:text-primary-700 text-sm md:text-base"
                    >
                      (31) 3517-4444
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaWhatsapp className="text-primary text-xl mt-1" />
                  <div>
                    <p className="font-semibold text-primary text-base md:text-lg">WhatsApp</p>
                    <a
                      href="https://wa.me/553135174444"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-700 text-sm md:text-base block"
                    >
                      (31) 3517-4444
                    </a>
                    <a
                      href="https://wa.me/5531995852423"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-700 text-sm md:text-base block"
                    >
                      (31) 99585-2423
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaMapMarkerAlt className="text-primary text-xl mt-1" />
                  <div>
                    <p className="font-semibold text-primary">Endereço</p>
                    <p className="text-gray-neutral text-sm md:text-base">
                      Rua dos Timbiras, 2072 - Salas 901/902<br />
                      Lourdes - Belo Horizonte/MG<br />
                      CEP: 30140-069
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaClock className="text-primary text-xl mt-1" />
                  <div>
                    <p className="font-semibold text-primary">Atendimento</p>
                    <p className="text-gray-neutral text-sm md:text-base">
                      De segunda a sexta - de 08:30 hs às 17:30 hs
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-4">
                Redes Sociais
              </h3>
              <div className="flex space-x-4 mb-6">
                <a
                  href="https://www.instagram.com/dmabe_gestaodebeneficios?igsh=MWZ6eHA3djY2dWpiYw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white p-3 rounded-lg hover:bg-primary-700 transition-colors"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-xl" />
                </a>
                <a
                  href="https://www.facebook.com/share/1AFPk8rELR/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
                  aria-label="Facebook"
                >
                  <FaFacebook className="text-xl" />
                </a>
                <a
                  href="https://wa.me/553135174444"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition-colors"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="text-xl" />
                </a>
              </div>
            </div>

            {/* CTA WhatsApp */}
            <div>
              <p className="text-primary text-base md:text-lg mb-4">
                Precisa de uma gestão de benefícios eficiente e humanizada?
              </p>
              <p className="text-gray-neutral text-sm md:text-base mb-4">
                Fale com nossa equipe e receba um atendimento especializado.
              </p>
              <a
                href="https://wa.me/553135174444"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors text-sm md:text-base font-medium"
              >
                <FaWhatsapp className="text-lg" />
                <span>👉 Chamar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-primary mb-6">
              Envie sua mensagem
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="companyName"
                  className="block text-sm md:text-base font-medium text-primary mb-2"
                >
                  Nome da empresa
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  className="w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="responsibleName"
                  className="block text-sm md:text-base font-medium text-primary mb-2"
                >
                  Nome do responsável
                </label>
                <input
                  type="text"
                  id="responsibleName"
                  name="responsibleName"
                  className="w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm md:text-base font-medium text-primary mb-2"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm md:text-base font-medium text-primary mb-2"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm md:text-base font-medium text-primary mb-2"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full bg-primary hover:bg-primary-700 disabled:bg-primary/50 disabled:cursor-not-allowed text-white px-6 py-4 rounded-lg transition-colors font-medium text-base md:text-lg"
              >
                {formStatus === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              
              {formMessage && (
                <div
                  className={`mt-4 p-4 rounded-lg text-sm md:text-base ${
                    formStatus === 'success'
                      ? 'bg-green-100 text-green-800'
                      : formStatus === 'error'
                      ? 'bg-red-100 text-red-800'
                      : ''
                  }`}
                >
                  {formMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

