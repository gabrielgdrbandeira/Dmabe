import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { companyName, responsibleName, phone, email, message } = body

    // Validação básica
    if (!companyName || !responsibleName || !email || !message) {
      return NextResponse.json(
        { error: 'Campos obrigatórios não preenchidos' },
        { status: 400 }
      )
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // Usando Web3Forms - serviço gratuito que não requer verificação de domínio
    const web3formsApiKey = process.env.WEB3FORMS_ACCESS_KEY

    if (!web3formsApiKey) {
      console.warn('WEB3FORMS_ACCESS_KEY não configurada.')
      console.log('📧 Email que seria enviado:')
      console.log('Dados:', { companyName, responsibleName, phone, email, message })
      
      return NextResponse.json(
        { 
          error: 'Serviço de email não configurado. Por favor, entre em contato diretamente pelo WhatsApp: (31) 99585-2345'
        },
        { status: 500 }
      )
    }

    // Formata o email em texto
    const emailText = `
Nova mensagem de contato do site DMABE

Nome da Empresa: ${companyName.trim()}
Nome do Responsável: ${responsibleName.trim()}
Telefone/WhatsApp: ${phone?.trim() || 'Não informado'}
Email: ${email.trim()}

Mensagem:
${message.trim()}

---
Esta mensagem foi enviada através do formulário de contato do site.
`

    console.log('Enviando email via Web3Forms')

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        access_key: web3formsApiKey,
        subject: `Contato do Site DMABE: ${companyName.trim()}`,
        from_name: responsibleName.trim(),
        from_email: email.trim(),
        phone: phone?.trim() || '',
        message: emailText,
      }),
    })

    console.log('Status da resposta Web3Forms:', response.status, response.statusText)

    if (!response.ok) {
      const errorData = await response.json().catch(async () => {
        const text = await response.text().catch(() => 'Erro desconhecido')
        return { message: text }
      })
      console.error('Erro completo do Web3Forms:', JSON.stringify(errorData, null, 2))
      throw new Error('Erro ao enviar mensagem via Web3Forms')
    }

    const result = await response.json()
    console.log('Resultado do Web3Forms:', result)

    if (!result.success) {
      console.error('Web3Forms retornou sucesso=false:', result)
      throw new Error(result.message || 'Erro ao enviar mensagem')
    }

    console.log('✅ Email enviado com sucesso via Web3Forms')

    return NextResponse.json(
      { message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao enviar email:', error)
    
    let errorMessage = 'Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato pelo WhatsApp: (31) 99585-2345'
    
    if (error instanceof Error) {
      if (error.message.includes('WhatsApp') || error.message.includes('tente novamente')) {
        errorMessage = error.message
      } else {
        errorMessage = 'Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato pelo WhatsApp: (31) 99585-2345'
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}


