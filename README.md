# Portfólio — Vinícius Mariano (Engenharia de Software & IA)

Site pessoal em **Next.js (App Router) + Tailwind CSS v4 + Motion**, tema escuro "Dark Slate & Esmeralda".

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Onde editar

- `src/data/profile.ts` — nome, bio, links, stack e áreas de atuação.
- `src/data/projects.ts` — projetos (veja o comentário no topo do arquivo para adicionar novos).
- `src/components/` — seções (Hero, StackMarquee, Projects, AboutBento, FocusAreas, Contact).
- `src/app/globals.css` — cores e fontes (tema).

## Deploy

- **Vercel (plano Hobby, gratuito):** importar o repositório diretamente pelo GitHub.
- Alternativas: Cloudflare Pages ou Netlify.
- Ao ter domínio, descomentar `metadataBase` em `src/app/layout.tsx`.

## Regras

- Nunca colocar senhas, tokens, telefone, endereço ou dados financeiros neste projeto.
- Este site é voltado exclusivamente ao portfólio profissional e técnico.
