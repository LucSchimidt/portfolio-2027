<script setup lang="ts">
const head = useLocaleHead()
const t = useSite()
useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  link: head.value.link,
  meta: head.value.meta
}))
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>
  <SiteHeader />
  <main id="main">
    <NuxtPage />
  </main>
  <footer class="wrap row label">
    <span>Schimidt Soluções de Tecnologia</span>
    <span class="muted">© 2027</span>
  </footer>
  <SourceDeck :t="t" />
  <CommandPalette />
  <CursorDot />
</template>

<style scoped>
footer { justify-content: space-between; padding-block: 24px; border-top: 2px solid var(--grafite); }
</style>
