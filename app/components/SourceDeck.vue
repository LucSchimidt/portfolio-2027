<script setup lang="ts">
import type { site } from '~/data/site'
const props = defineProps<{ t: typeof site.en }>()

const localePath = useLocalePath()
const baseName = useRouteBaseName()
const route = useRoute()

const pages = computed(() => [
  { id: 'index', path: '/', label: props.t.deck.home },
  { id: 'services', path: '/services', label: props.t.nav.services },
  { id: 'work', path: '/work', label: props.t.nav.work },
  { id: 'about', path: '/about', label: props.t.nav.about },
  { id: 'blog', path: '/blog', label: props.t.nav.blog },
  { id: 'contact', path: '/contact', label: props.t.nav.contact }
])
const current = computed(() => String(baseName(route) ?? '').split('-')[0])

const time = ref('--:--')
let clock: ReturnType<typeof setInterval> | undefined
const tick = () => { time.value = new Date().toTimeString().slice(0, 5) }
onMounted(() => {
  tick()
  clock = setInterval(tick, 10_000)
  // carrega o código das outras páginas antes do primeiro toque
  pages.value.forEach(p => preloadRouteComponents(localePath(p.path)))
})
onUnmounted(() => clearInterval(clock))
</script>

<template>
  <nav class="taskbar" :aria-label="t.deck.label">
    <span class="start" aria-hidden="true">LS&gt;_</span>
    <ul>
      <li v-for="p in pages" :key="p.id">
        <NuxtLink class="task" :class="{ on: p.id === current }" :to="localePath(p.path)">{{ p.label }}</NuxtLink>
      </li>
    </ul>
    <div class="tray">
      <LangSelect />
      <span aria-hidden="true">{{ time }}</span>
    </div>
  </nav>
</template>

<style scoped>
.taskbar { view-transition-name: deck; position: fixed; inset: auto 0 0; z-index: 5; display: flex; align-items: center; gap: 12px; min-height: var(--deck-h); padding: 6px 6px calc(6px + env(safe-area-inset-bottom)); background: var(--painel); box-shadow: inset 0 1px 0 #fff, 0 -1px 0 var(--grafite); }
.start, .tray { display: none; }
ul { flex: 1; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3px; margin: 0; padding: 0; list-style: none; }
.task { display: flex; align-items: center; justify-content: center; min-height: 48px; color: var(--grafite); text-decoration: none; box-shadow: var(--alto); font: 600 9px/1.1 var(--mono); text-transform: uppercase; }
.task:active, .task.on { box-shadow: var(--fundo); background: var(--papel); }
.task.on { color: var(--laranja); }
@media (min-width: 900px) {
  .start { display: flex; align-items: center; min-height: 44px; padding: 0 14px; background: var(--grafite); color: var(--ambar); font: 600 14px var(--mono); }
  .tray { display: flex; align-items: center; gap: 12px; padding: 0 0 0 12px; font: 600 13px var(--mono); }
  .task { min-height: 44px; font-size: 12px; letter-spacing: .06em; }
}
</style>
