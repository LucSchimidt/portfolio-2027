<script setup lang="ts">
import type { site } from '~/data/site'
const props = defineProps<{ t: typeof site.en }>()
const localePath = useLocalePath()
const { locale } = useI18n()

const commands = computed(() => (['services', 'work', 'about', 'blog', 'contact'] as const).map(id => ({
  id, label: props.t.nav[id].toLowerCase(), to: localePath(`/${id}`)
})))

const code = computed(() => {
  const pt = locale.value === 'pt'
  const facts = props.t.hero.facts.map(([, v]) => `'${v}'`)
  return [
    pt ? '// quem vai escrever o seu código' : '// who will be writing your code',
    'const lucas = {',
    `  ${pt ? 'cargo' : 'role'}: '${pt ? 'Engenheiro de software' : 'Software engineer'}',`,
    `  ${pt ? 'experiencia' : 'experience'}: ${facts[0]},`,
    `  ${pt ? 'contrato' : 'markets'}: ${facts[1]},`,
    `  ${pt ? 'base' : 'timezone'}: ${facts[2]},`,
    "  stack: ['Python', 'TypeScript', 'Vue'],",
    "  cloud: ['GCP', 'Cloud Run'],",
    "  ai: ['RAG', 'LangGraph', 'Agents']",
    '}'
  ].join('\n')
})
</script>

<template>
  <div class="wrap page">
    <section class="hero">
      <div class="intro">
        <p class="label muted">{{ t.hero.kicker }}</p>
        <h1>Lucas <br>Schimidt</h1>
        <p class="lead">{{ t.hero.lead }}</p>
        <p class="muted">{{ t.hero.more }}</p>
        <div class="row">
          <NuxtLink class="btn btn-primary" :to="localePath('/work')"><span aria-hidden="true">▶</span>{{ t.hero.primary }}</NuxtLink>
          <NuxtLink class="btn" :to="localePath('/contact')">{{ t.hero.secondary }}</NuxtLink>
        </div>
      </div>

      <OsWindow class="editor" title="lucas.ts" status="TypeScript · UTF-8">
        <CodeView :key="locale" :code="code" typed />
      </OsWindow>
    </section>

    <OsWindow title="terminal">
      <nav class="term" :aria-label="t.hero.dial">
        <p># {{ t.hero.dial }}</p>
        <NuxtLink v-for="c in commands" :key="c.id" :to="c.to"><span aria-hidden="true">&gt; cd </span>{{ c.label }}</NuxtLink>
      </nav>
    </OsWindow>

    <ul class="principles">
      <li v-for="(p, i) in t.hero.principles" :key="p.title">
        <span class="label muted">0{{ i + 1 }}</span>
        <h2>{{ p.title }}</h2>
        <p>{{ p.text }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.page { gap: 32px; }
.hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-items: center; padding-block: clamp(8px, 4vw, 40px); }
.intro { container-type: inline-size; display: grid; gap: 20px; min-width: 0; }
h1 { font-size: clamp(2rem, 11.5cqi, 5rem); line-height: 1; font-weight: 800; text-transform: uppercase; }
.lead { font-size: clamp(1.0625rem, 2.5vw, 1.25rem); }
.editor :deep(.os-body) { padding: 0; }
.term { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin: calc(-1 * clamp(12px, 2.5vw, 24px)); padding: 12px 16px; background: #17161a; font: 400 13px var(--mono); }
.term p { width: 100%; color: #8e8b93; }
.term a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 10px; color: #ece9e2; text-decoration: none; }
.term a span { color: var(--led); white-space: pre; }
.term a:hover, .term a:focus-visible { background: #ece9e2; color: #17161a; }
.principles { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); margin: 0; padding: 0; list-style: none; }
.principles li { display: grid; gap: 10px; align-content: start; padding: 20px; background: var(--painel); box-shadow: var(--alto); }
.principles h2 { font-size: 1.125rem; }
@media (min-width: 900px) { .hero { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }
</style>
