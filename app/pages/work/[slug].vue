<script setup lang="ts">
const t = useSite()
const route = useRoute()
const localePath = useLocalePath()

const { data } = await useProjects()
const items = computed(() => data.value ?? [])
const index = computed(() => items.value.findIndex(p => p.slug === route.params.slug))
if (index.value < 0) throw createError({ statusCode: 404, fatal: true })
const project = computed(() => items.value[index.value]!)
usePageMeta(() => project.value.title)

// ao voltar, a pasta abre no disquete deste projeto
const crate = useState('crate', () => 0)
crate.value = index.value

const tab = ref<'a' | 'b'>('a')
const next = computed(() => items.value[(index.value + 1) % items.value.length]!)
</script>

<template>
  <article class="wrap page">
    <NuxtLink class="label back" :to="localePath('/work')">◀ {{ t.crate.back }}</NuxtLink>
    <div class="top">
      <FloppyDisk class="disk" :name="project.title" :index="index" />
      <div class="name">
        <h1>{{ project.title }}</h1>
        <p class="label muted">{{ project.kind }}<template v-if="project.draft"> · {{ t.work.placeholder }}</template></p>
      </div>
    </div>

    <OsWindow v-if="project.cover" class="cover" :title="`${project.slug}.bmp`">
      <img :src="project.cover" width="1280" height="480" alt="">
    </OsWindow>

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
          <ContentRenderer :value="project" class="md" />
        </template>
      </div>
    </OsWindow>

    <NuxtLink v-if="items.length > 1" class="btn next" :to="localePath(`/work/${next.slug}`)">{{ next.title }} ▶▶</NuxtLink>
  </article>
</template>

<style scoped>
.back { justify-self: start; display: inline-flex; align-items: center; min-height: 44px; }
.top { display: flex; align-items: center; gap: clamp(16px, 4vw, 32px); }
/* dois seletores: no build o CSS do FloppyDisk vem depois e venceria um só */
.top .disk { flex: none; width: clamp(96px, 24vw, 160px); }
.name { display: grid; gap: 8px; min-width: 0; }
h1 { font-size: clamp(1.75rem, 7vw, 3rem); font-weight: 800; }
.cover :deep(.os-body) { padding: 4px; }
.cover img { display: block; width: 100%; height: auto; box-shadow: var(--fundo); image-rendering: pixelated; }
.tabs { display: flex; flex-wrap: wrap; gap: 3px; }
.doc { display: grid; gap: 10px; align-content: start; min-height: 14rem; padding: clamp(16px, 3vw, 32px); background: var(--papel); box-shadow: var(--fundo); }
.doc p { max-width: 44em; font-size: 1.0625rem; }
.doc h2, .doc :deep(h2) { font: 600 13px var(--mono); color: var(--laranja); text-transform: uppercase; }
.doc :deep(.md h2)::before { content: '# '; }
.next { justify-self: start; }
</style>
