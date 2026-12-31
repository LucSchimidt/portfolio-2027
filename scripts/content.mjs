// prepara .content/ para o build: copia ou clona o portfolio-content e tira os rascunhos
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const REPO = 'https://github.com/LucSchimidt/portfolio-content.git'
const LOCAL = '../portfolio-content'
const OUT = '.content'

function stop(msg) {
  console.error(`\n[conteúdo] ${msg}\n`)
  process.exit(1)
}

fs.rmSync(OUT, { recursive: true, force: true })
const token = process.env.CONTENT_TOKEN

if (token) {
  // o token vai por variável de ambiente para não aparecer no log nem no .git/config
  const auth = Buffer.from(`x-access-token:${token}`).toString('base64')
  try {
    execFileSync('git', ['clone', '--quiet', '--depth', '1', '--branch', 'main', REPO, OUT], {
      stdio: 'inherit',
      env: {
        ...process.env,
        GIT_TERMINAL_PROMPT: '0',
        GIT_CONFIG_COUNT: '1',
        GIT_CONFIG_KEY_0: 'http.https://github.com/.extraheader',
        GIT_CONFIG_VALUE_0: `Authorization: Basic ${auth}`
      }
    })
  }
  catch {
    stop('Não foi possível baixar o portfolio-content. Confira se o CONTENT_TOKEN ainda vale e tem leitura nesse repositório.')
  }
  fs.rmSync(path.join(OUT, '.git'), { recursive: true, force: true })
}
else if (fs.existsSync(LOCAL)) {
  for (const dir of ['blog', 'work', 'media']) fs.cpSync(path.join(LOCAL, dir), path.join(OUT, dir), { recursive: true })
}
else stop(`Defina CONTENT_TOKEN ou deixe o portfolio-content em ${LOCAL}.`)

// o rascunho sai antes do build porque o Nuxt Content publica o texto de tudo o que lê
let published = 0
let drafts = 0
for (const type of ['blog', 'work']) {
  for (const lang of ['pt', 'en']) {
    const dir = path.join(OUT, type, lang)
    if (!fs.existsSync(dir)) stop(`Falta a pasta ${type}/${lang} no portfolio-content.`)
    for (const name of fs.readdirSync(dir)) {
      const file = path.join(dir, name)
      const head = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
      // na dúvida, fica de fora: só entra o que diz draft: false
      if (/^draft:\s*false\s*$/m.test(head)) published++
      else { fs.rmSync(file); drafts++ }
    }
  }
}
console.log(`[conteúdo] ${published} arquivo(s) publicado(s), ${drafts} rascunho(s) de fora`)
