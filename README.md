# Portal Ministerial

Site institucional ministerial desenvolvido em **Next.js 14 + Tailwind CSS**.

## Tecnologias

- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- Google Fonts: Playfair Display + Inter

## Como rodar

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build
npm start
```

Acesse: http://localhost:3000

## Estrutura de pastas

```
src/
├── app/
│   ├── layout.tsx       # Layout raiz (fontes, metadata, SEO)
│   ├── globals.css      # Tailwind + estilos globais
│   └── page.tsx         # Home page
└── components/
    ├── Navbar.tsx        # Menu de navegação (responsivo)
    ├── Footer.tsx        # Rodapé com links e contato
    └── WhatsAppButton.tsx # Botão flutuante WhatsApp

```

## Paleta de cores

| Variável         | Hex       | Uso                  |
|-----------------|-----------|----------------------|
| navy.DEFAULT    | #0D1B2A   | Fundo principal      |
| navy.medium     | #0a1520   | Navbar / header      |
| navy.light      | #0f2030   | Seções alternadas    |
| gold.DEFAULT    | #D4AF37   | Destaque / acento    |
| cream.DEFAULT   | #EDE7D6   | Texto principal      |
| cream.muted     | #c8c0a8   | Texto secundário     |

## Deploy — Vercel

```bash
npm i -g vercel
vercel
```

## Próximas páginas a criar

- [ ] /sobre
- [ ] /palestras
- [ ] /hebraico
- [ ] /agenda
- [ ] /contato
- [ ] /privacidade
