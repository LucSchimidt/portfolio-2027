# lucasschimidt.com

Textos e contatos: `app/data/site.ts`.

```
npm install
npm run dev
npm run generate   # site estático em .output/public
```

## Blog

Um artigo é um arquivo `.md` em `content/blog/pt/` e outro com o mesmo nome em `content/blog/en/`.
`draft: true` no cabeçalho mostra a marca de rascunho.

## Projetos

Um projeto é um arquivo `.md` em `content/work/pt/` e outro com o mesmo nome em `content/work/en/`.
O nome do arquivo vira o endereço. Cabeçalho:

```
---
title: Nome do projeto
kind: Micro-SaaS
problem: "Uma ou duas frases sobre o problema."
cover: /work/nome-do-arquivo.svg
order: 1
draft: false
---
```

A capa é opcional e fica em `public/work/` (proporção 8:3). As atuais são desenhos gerados por
`node scripts/covers.mjs`; uma captura de tela real pode substituir qualquer uma.

O texto abaixo do cabeçalho aparece na aba da solução e aceita Markdown.

## Currículo

Editar `cv/resume-en.html` ou `cv/curriculo-pt.html` e gerar o PDF com o Edge (exemplo em português):

```
& "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe" --headless --no-pdf-header-footer "--print-to-pdf=$PWD\public\cv\lucas-schimidt-curriculo-pt.pdf" "$PWD\cv\curriculo-pt.html"
```

Em inglês: `cv\resume-en.html` para `public\cv\lucas-schimidt-resume-en.pdf`.

## Publicação (Cloudflare Workers)

Com o repositório ligado em Workers Builds, cada push na `main` publica o site.

- Build command: `npm run generate`
- Deploy command: `npx wrangler deploy`

A configuração fica em `wrangler.jsonc`.
