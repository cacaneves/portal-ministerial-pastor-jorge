# Portal Ministerial

Site institucional do ministério do Pastor Jorge Soares: palestras, ensino de hebraico bíblico, vídeos, agenda de eventos e contato.

## Tecnologias

- Next.js 16 (App Router) e React 18
- Tailwind CSS 3
- TypeScript
- Google Fonts: Playfair Display e Inter
- Newsletter integrada ao Brevo
- Deploy: Vercel (automático a cada `git push` na branch `main`)

## Páginas

| Rota | Conteúdo |
|------|----------|
| `/` | Início |
| `/sobre` | História, formação e missão |
| `/palestras` | Palestras e seminários |
| `/hebraico` | Cursos de hebraico, grego e estudo bíblico |
| `/videos` | Aulas e ensinamentos em vídeo |
| `/agenda` | Próximos eventos |
| `/contato` | Contato via WhatsApp e e-mail |
| `/privacidade` | Política de privacidade |

Também existem `/sitemap.xml`, `/robots.txt` e a rota `POST /api/newsletter`.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento: http://localhost:3000
npm run build    # build de produção
npm start        # serve o último build
```

Use um servidor por vez e pare o anterior com `Ctrl+C`.

## Variáveis de ambiente

Crie o arquivo `.env.local` (ele não vai para o GitHub) e configure as mesmas variáveis na Vercel, em Settings > Environment Variables:

```
BREVO_API_KEY=
BREVO_LIST_ID=
```

## Como atualizar o conteúdo

| O quê | Onde editar |
|-------|-------------|
| Eventos da agenda (Home e Agenda) | `src/data/eventos.ts` |
| Redes sociais (rodapé) | `src/data/redes.ts` |
| Palestras | `src/app/palestras/page.tsx` |
| Vídeos | `src/app/videos/page.tsx` |
| WhatsApp e e-mail | `WhatsAppButton.tsx`, `contato/page.tsx` e `Footer.tsx` |

**Agenda:** cada evento tem uma data no formato `AAAA-MM-DD`. Eventos com data passada saem sozinhos do site, e as páginas se atualizam a cada hora.

**Redes sociais:** rede com `url` vazia não aparece no rodapé.

## Estrutura de pastas

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz, metadata e Schema.org
│   ├── page.tsx            # Início
│   ├── sobre/ palestras/ hebraico/ videos/ agenda/ contato/ privacidade/
│   ├── api/newsletter/     # Cadastro na newsletter (Brevo)
│   ├── sitemap.ts
│   ├── robots.ts
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Newsletter.tsx
│   └── WhatsAppButton.tsx
└── data/
    ├── eventos.ts          # Agenda de eventos
    └── redes.ts            # Redes sociais
public/                     # Imagens (fotos do pastor, og-image.jpg)
```

## Paleta de cores

| Variável | Hex | Uso |
|----------|-----|-----|
| navy.DEFAULT | #0D1B2A | Fundo principal |
| navy.medium | #0a1520 | Navbar e cabeçalho |
| navy.light | #0f2030 | Seções alternadas |
| gold.DEFAULT | #D4AF37 | Destaque |
| cream.DEFAULT | #EDE7D6 | Texto principal |
| cream.muted | #c8c0a8 | Texto secundário |

## Observações

- Imagem de compartilhamento (prévia no WhatsApp e redes): `public/og-image.jpg`, 1200x630.
- O endereço do site usado no sitemap, no canonical e no Schema está definido em `src/app/layout.tsx` e `src/app/sitemap.ts`.
