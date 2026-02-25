import Link from 'next/link'
import { FaCheckCircle, FaWhatsapp, FaHome } from 'react-icons/fa'

export default function Obrigado() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <FaCheckCircle className="text-green-500 text-6xl md:text-8xl mx-auto mb-6" />
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Mensagem Enviada com Sucesso!
          </h1>
          
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          
          <p className="text-base md:text-lg text-gray-neutral mb-8">
            Obrigado por entrar em contato com a DMABE!
          </p>
          
          <p className="text-sm md:text-base text-gray-neutral mb-12">
            Recebemos sua mensagem e nossa equipe entrará em contato em breve.
            <br />
            Em caso de urgência, você pode nos contatar diretamente pelo WhatsApp.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/553135174444"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg transition-colors text-base md:text-lg font-medium"
            >
              <FaWhatsapp className="text-xl" />
              <span>Falar no WhatsApp</span>
            </a>
            
            <Link
              href="/"
              className="inline-flex items-center space-x-2 bg-primary hover:bg-primary-700 text-white px-8 py-4 rounded-lg transition-colors text-base md:text-lg font-medium"
            >
              <FaHome className="text-xl" />
              <span>Voltar ao Início</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

