<script setup lang="ts">
const t = useSite()
const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const open = useState('palette', () => false)
const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement>()
const box = ref<HTMLElement>()
const list = ref<HTMLElement>()
let before: HTMLElement | null = null

const pages = ['', 'services', 'work', 'about', 'blog', 'contact'] as const

// sem acento e sem o "cd" do terminal, para "cd /servicos" achar Serviços
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

const items = computed(() => {
  const q = plain(query.value).replace(/^cd\s+/, '')
  return pages.map(page => ({
    label: page ? t.value.nav[page] : t.value.deck.home,
    to: localePath(`/${page}`)
  })).filter(i => plain(`${i.label} ${i.to}`).includes(q))
})

watch(query, () => { active.value = 0 })
watch(() => route.fullPath, () => { open.value = false })

watch(open, async (value) => {
  document.documentElement.style.overflow = value ? 'hidden' : ''
  if (value) {
    before = document.activeElement as HTMLElement | null
    query.value = ''
    active.value = 0
    await nextTick()
    input.value?.focus()
  }
  else before?.focus({ preventScroll: true })
})

function go(i: number) {
  const item = items.value[i]
  if (!item) return
  open.value = false
  return navigateTo(item.to)
}

async function step(delta: number) {
  const n = items.value.length
  if (!n) return
  active.value = (active.value + delta + n) % n
  await nextTick()
  list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
}

function shortcut(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
  }
  else if (open.value && e.key === 'Escape') {
    e.preventDefault()
    open.value = false
  }
  // o Tab circula só dentro da janela
  else if (open.value && e.key === 'Tab') {
    e.preventDefault()
    const stops = [...box.value!.querySelectorAll<HTMLElement>('input, button')]
    const at = stops.indexOf(document.activeElement as HTMLElement)
    stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]!.focus()
  }
}

onMounted(() => window.addEventListener('keydown', shortcut))
onUnmounted(() => {
  window.removeEventListener('keydown', shortcut)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div v-if="open" class="veil" @mousedown.self="open = false">
    <div ref="box" class="box" role="dialog" aria-modal="true" :aria-label="t.palette.title">
      <OsWindow :title="t.palette.title" :close-label="t.palette.close" @close="open = false">
        <div class="field">
          <span aria-hidden="true">&gt;</span>
          <input
            ref="input" v-model="query" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list"
            :aria-activedescendant="items.length ? `palette-${active}` : undefined" :aria-label="t.palette.placeholder"
            :placeholder="t.palette.placeholder" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"
            @keydown.down.prevent="step(1)" @keydown.up.prevent="step(-1)" @keydown.enter.prevent="go(active)"
          >
        </div>
        <ul id="palette-list" ref="list" role="listbox">
          <li v-for="(item, i) in items" :id="`palette-${i}`" :key="item.to" role="option" :aria-selected="i === active">
            <a :href="item.to" tabindex="-1" @click.prevent="go(i)" @mousemove="active = i">
              <span>{{ item.label }}</span>
              <span class="path">cd {{ item.to }}</span>
            </a>
          </li>
        </ul>
        <p v-if="!items.length" class="empty" role="status">{{ t.palette.empty }}</p>
        <p class="hint">{{ t.palette.hint }}</p>
      </OsWindow>
    </div>
  </div>
</template>

<style scoped>
/* abaixo do cursor próprio (z-index 100); por isso não é um <dialog> modal */
.veil { position: fixed; inset: 0; z-index: 50; display: grid; justify-items: center; align-content: start; padding: min(12vh, 96px) 12px 12px; background: rgba(27,26,23,.45); }
.box { width: min(100%, 520px); min-width: 0; }
.field { display: flex; align-items: center; gap: 8px; padding-inline: 12px; background: var(--branco); box-shadow: var(--fundo); font: 600 16px var(--mono); color: var(--laranja); }
input { flex: 1; min-width: 0; min-height: 48px; border: 0; outline: 0; background: none; color: var(--grafite); font: 400 16px var(--mono); }
.field:focus-within { outline: 2px dashed var(--laranja); outline-offset: 2px; }
ul { max-height: min(46vh, 380px); margin: 12px 0 0; padding: 4px; overflow-y: auto; overscroll-behavior: contain; list-style: none; background: var(--papel); box-shadow: var(--fundo); }
ul:empty { display: none; }
a { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 40px; padding: 4px 10px; color: var(--grafite); text-decoration: none; }
.path { font: 400 12px var(--mono); color: var(--chumbo); }
[aria-selected='true'] a { background: var(--laranja); color: var(--branco); }
[aria-selected='true'] .path { color: var(--branco); }
.empty { margin-top: 12px; }
.hint { margin-top: 10px; font: 400 12px/1.6 var(--mono); color: var(--chumbo); }
@media (hover: none) { .hint { display: none; } }
</style>
