<script setup lang="ts">
const t = useSite()
const route = useRoute()
const localePath = useLocalePath()

const index = computed(() => t.value.work.items.findIndex(p => p.slug === route.params.slug))
if (index.value < 0) throw createError({ statusCode: 404, fatal: true })
const project = computed(() => t.value.work.items[index.value]!)
usePageMeta(() => project.value.name)

// ao voltar, a pasta abre no disquete deste projeto
const crate = useState('crate', () => 0)
crate.value = index.value

const tab = ref<'a' | 'b'>('a')
const next = computed(() => t.value.work.items[(index.value + 1) % t.value.work.items.length]!)
</script>

<template>
  <article class="wrap page">
    <NuxtLink class="label back" :to="localePath('/work')">◀ {{ t.crate.back }}</NuxtLink>
    <div class="top">
      <FloppyDisk class="disk" :name="project.name" :index="index" />
      <div class="name">
        <h1>{{ project.name }}</h1>
        <p class="label muted">{{ project.kind }}<template v-if="project.draft"> · {{ t.work.placeholder }}</template></p>
      </div>
    </div>

    <OsWindow :title="`${project.slug}/README`" :style="{ viewTransitionName: `win-${project.slug}` }">
      <div class="tabs">
        <button v-for="s in (['a', 'b'] as const)" :key="s" type="button" class="btn" :aria-pressed="tab === s" @click="tab = s">
          {{ s === 'a' ? t.crate.sideA : t.crate.sideB }}
        </button>
      </div>
      <div class="doc">
        <template v-if="tab === 'a'">
          <h2># {{ t.work.labels.problem }}</h2>
          <p>{{ project.problem }}</p>
        </template>
        <template v-else>
          <h2># {{ t.work.labels.solution }}</h2>
          <p>{{ project.solution }}</p>
          <h2># {{ t.work.labels.result }}</h2>
          <p>{{ project.result }}</p>
        </template>
      </div>
    </OsWindow>

    <NuxtLink class="btn next" :to="localePath(`/work/${next.slug}`)">{{ next.name }} ▶▶</NuxtLink>
  </article>
</template>

<style scoped>
.back { justify-self: start; display: inline-flex; align-items: center; min-height: 44px; }
.top { display: flex; align-items: center; gap: clamp(16px, 4vw, 32px); }
.disk { flex: none; width: clamp(96px, 24vw, 160px); }
.name { display: grid; gap: 8px; min-width: 0; }
h1 { font-size: clamp(1.75rem, 7vw, 3rem); font-weight: 800; }
.tabs { display: flex; flex-wrap: wrap; gap: 3px; }
.doc { display: grid; gap: 10px; align-content: start; min-height: 14rem; padding: clamp(16px, 3vw, 32px); background: var(--papel); box-shadow: var(--fundo); }
.doc p { max-width: 44em; font-size: 1.0625rem; }
.doc h2 { font: 600 13px var(--mono); color: var(--laranja); text-transform: uppercase; }
.next { justify-self: start; }
</style>
