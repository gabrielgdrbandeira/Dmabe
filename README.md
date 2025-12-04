# DMABE - Site Institucional

Site institucional da DMABE - Administradora, Gestão e Cobrança Empresarial de Benefícios LTDA.

## Tecnologias

- Next.js 14
- TypeScript
- Tailwind CSS
- React Icons

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Configure a variável de ambiente (opcional, para formulário de contato):
Crie um arquivo `.env.local` na raiz do projeto:
```
WEB3FORMS_ACCESS_KEY=sua_chave_aqui
```

Para obter uma chave gratuita, acesse: https://web3forms.com

3. Adicione a logo:
- Extraia a logo do arquivo PDF `LOGOMARCAS D'MABE.pdf`
- Salve como `logo.png` na pasta `public/`

4. Execute o projeto em desenvolvimento:
```bash
npm run dev
```

5. Acesse: http://localhost:3000

## Estrutura do Projeto

- `/app` - Páginas e rotas do Next.js
- `/components` - Componentes React reutilizáveis
- `/public` - Arquivos estáticos (imagens, logos, etc.)

## Páginas

- `/` - Home (Hero, O que fazemos, Chamada de confiança)
- `/sobre` - Sobre a empresa (Missão, Visão, Valores)
- `/servicos` - Nossos serviços
- `/vantagens` - Por que escolher a DMABE
- `/contato` - Formulário de contato e informações

## Build para Produção

```bash
npm run build
npm start
```


