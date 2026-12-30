<script setup lang="ts">
const localePath = useLocalePath()
const t = useSite()
const open = useState('palette', () => false)

// no Mac o atalho é ⌘K; só dá para saber no navegador
const combo = ref('Ctrl K')
onMounted(() => { if (/Mac|iPhone|iPad/.test(navigator.userAgent)) combo.value = '⌘ K' })
</script>

<template>
  <header>
    <div class="wrap bar">
      <NuxtLink class="mark" :to="localePath('/')">Lucas Schimidt</NuxtLink>
      <div class="tools">
        <!-- no computador o seletor fica na barra de tarefas -->
        <LangSelect class="top-lang" />
        <button type="button" class="search" :aria-label="t.palette.open" :title="t.palette.open" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" @click="open = true">
          <svg width="14" height="14" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
            <path fill="currentColor" d="M1 0h3v1H1zM0 1h1v3H0zM4 1h1v3H4zM1 4h3v1H1zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6z" />
          </svg>
          <kbd aria-hidden="true">{{ combo }}</kbd>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
header { background: var(--painel); box-shadow: inset 0 -1px 0 #8b887f, 0 1px 0 var(--grafite); }
.bar { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding-block: 8px; }
.mark { display: inline-flex; align-items: center; min-height: 44px; font: 800 clamp(18px, 5vw, 24px)/1 var(--display); font-stretch: 125%; text-transform: uppercase; color: var(--grafite); text-decoration: none; }
.tools { display: flex; gap: 8px; align-items: center; }
.search { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 32px; height: 30px; padding: 0 8px; border: 0; background: var(--painel); color: var(--grafite); box-shadow: var(--alto); }
.search:active { box-shadow: var(--fundo); }
/* área de toque maior que o desenho */
.search::after { content: ''; position: absolute; inset: -7px -4px; }
kbd { font: 600 11px/1 var(--mono); white-space: nowrap; }
/* sem teclado não faz sentido anunciar o atalho */
@media (hover: none) { kbd { display: none; } .search { width: 44px; height: 44px; } }
@media (min-width: 900px) {
  .top-lang { display: none; }
  .tools { position: absolute; right: var(--gutter); top: 50%; translate: 0 -50%; }
}
</style>
