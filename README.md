# lucasschimidt.com

Textos e contatos: `app/data/site.ts`.

```
npm install
npm run dev
npm run generate   # site estático em .output/public
```

## Projetos e blog

Ficam em outro repositório, o `portfolio-content` (privado), com o formato dos arquivos e as regras de escrita.

- `npm run dev` lê direto da pasta `../portfolio-content`, com os rascunhos.
- `npm run generate` prepara a pasta `.content/` sem os rascunhos: baixa o repositório se houver
  `CONTENT_TOKEN`, ou copia a pasta vizinha se não houver.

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
- Segredo de build `CONTENT_TOKEN`: token do GitHub só com leitura do `portfolio-content`

Um push no `portfolio-content` também publica: ele chama o deploy hook da Cloudflare.

A configuração fica em `wrangler.jsonc`.
