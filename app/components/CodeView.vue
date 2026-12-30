<script setup lang="ts">
const props = defineProps<{ code: string, typed?: boolean }>()

// colore comentários, textos, palavras reservadas e chaves de objeto
const rule = /(\/\/.*$|^\s*#.*$)|('[^']*')|\b(const|export|default|return|await|function|true|false)\b|([\p{L}_][\p{L}\p{N}_]*)(?=:)|(\d+)/gmu
const kinds = ['com', 'str', 'kw', 'key', 'num']

const lines = computed(() => props.code.split('\n').map((line) => {
  const parts: { text: string, kind?: string }[] = []
  let last = 0
  for (const m of line.matchAll(rule)) {
    if (m.index > last) parts.push({ text: line.slice(last, m.index) })
    parts.push({ text: m[0], kind: kinds[m.slice(1).findIndex(Boolean)] })
    last = m.index + m[0].length
  }
  parts.push({ text: line.slice(last) })
  return parts
}))
</script>

<template>
  <pre class="code" :class="{ typed }"><code><span v-for="(parts, n) in lines" :key="n" class="ln" :style="{ '--n': n }"><span class="no" aria-hidden="true">{{ n + 1 }}</span><span class="tx"><span v-for="(p, i) in parts" :key="i" :class="p.kind">{{ p.text }}</span></span></span></code></pre>
</template>

<style scoped>
.code { margin: 0; padding: 12px 12px 12px 0; overflow: hidden; background: #17161a; color: #ece9e2; box-shadow: var(--fundo); font: 400 13px/1.75 var(--mono); }
code { font: inherit; }
.ln { display: flex; }
.no { flex: none; width: 3.2em; padding-right: 1em; text-align: right; color: #6f6c74; user-select: none; }
.tx { min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.com { color: #8e8b93; }
.str { color: var(--ambar); }
.kw { color: #ff8a55; }
.key { color: #92d3c3; }
.num { color: #c8b6ff; }
/* as linhas aparecem como se estivessem sendo digitadas */
.typed .ln { animation: type .25s steps(12, end) both; animation-delay: calc(var(--n) * .12s); }
.typed .ln:last-child .tx::after { content: '▌'; color: var(--led); animation: blink 1s steps(1) infinite; }
@keyframes type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
@keyframes blink { 50% { opacity: 0; } }
</style>
