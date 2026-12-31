import { contentDir } from './content.dir'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-29',
  modules: ['@nuxtjs/i18n', '@nuxt/content'],
  content: {
    // usa o SQLite que já vem no Node, sem pacote nativo para compilar
    experimental: { sqliteConnector: 'native' },
    build: { markdown: { highlight: { theme: 'github-dark', langs: ['python', 'sql', 'bash', 'ts', 'vue', 'yaml', 'json'] }, toc: { depth: 2 } } }
  },
  experimental: { viewTransition: true },
  css: [
    '@fontsource-variable/archivo/standard.css',
    '@fontsource/ibm-plex-sans/400.css',
    '@fontsource/ibm-plex-sans/500.css',
    '@fontsource/ibm-plex-sans/600.css',
    '@fontsource/ibm-plex-mono/400.css',
    '@fontsource/ibm-plex-mono/600.css',
    '~/assets/css/main.css'
  ],
  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // o site já tem as duas línguas: o tradutor do Chrome desfazia a troca de idioma
      htmlAttrs: { translate: 'no' },
      meta: [{ name: 'theme-color', content: '#dedcd6' }, { name: 'google', content: 'notranslate' }]
    }
  },
  i18n: {
    baseUrl: 'https://lucasschimidt.com',
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'pt', language: 'pt-BR', name: 'Português' }
    ],
    detectBrowserLanguage: false
  },
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/pt'] },
    // media/work/x.svg do portfolio-content vira /work/x.svg
    publicAssets: [{ dir: `${contentDir}/media`, baseURL: '/' }]
  }
})
