import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// os textos e as capas ficam no repositório portfolio-content: no dev, direto da pasta vizinha,
// com os rascunhos; no build, da cópia sem rascunhos feita por scripts/content.mjs
const local = resolve('../portfolio-content')

export const contentDir = process.env.NODE_ENV !== 'production' && existsSync(local) ? local : resolve('.content')
