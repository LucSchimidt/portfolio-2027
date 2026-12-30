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

## Publicação (Cloudflare Workers)

Com o repositório ligado em Workers Builds, cada push na `main` publica o site.

- Build command: `npm run generate`
- Deploy command: `npx wrangler deploy`

A configuração fica em `wrangler.jsonc`.
