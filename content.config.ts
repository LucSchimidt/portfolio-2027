import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'
import { contentDir as cwd } from './content.dir'

// um artigo = um arquivo .md em blog/<idioma>/; o mesmo nome nos dois idiomas
const posts = (lang: 'en' | 'pt') => defineCollection({
  type: 'page',
  source: { cwd, include: `blog/${lang}/*.md`, prefix: '/blog' },
  schema: z.object({
    tag: z.string(),
    date: z.string(),
    order: z.number().default(0),
    draft: z.boolean().default(false)
  })
})

// um projeto = um arquivo .md em work/<idioma>/, com o mesmo cuidado
const projects = (lang: 'en' | 'pt') => defineCollection({
  type: 'page',
  source: { cwd, include: `work/${lang}/*.md`, prefix: '/work' },
  schema: z.object({
    kind: z.string(),
    cover: z.string().optional(),
    problem: z.string(),
    order: z.number().default(0),
    draft: z.boolean().default(false)
  })
})

export default defineContentConfig({
  collections: { blog_en: posts('en'), blog_pt: posts('pt'), work_en: projects('en'), work_pt: projects('pt') }
})
