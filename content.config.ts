import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

// um artigo = um arquivo .md em content/blog/<idioma>/; o mesmo nome nos dois idiomas
const posts = (lang: 'en' | 'pt') => defineCollection({
  type: 'page',
  source: { include: `blog/${lang}/*.md`, prefix: '/blog' },
  schema: z.object({
    tag: z.string(),
    date: z.string(),
    order: z.number().default(0),
    draft: z.boolean().default(false)
  })
})

export default defineContentConfig({
  collections: { blog_en: posts('en'), blog_pt: posts('pt') }
})
