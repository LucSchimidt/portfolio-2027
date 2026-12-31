<script setup lang="ts">
const t = useSite()
const { locale } = useI18n()
const localePath = useLocalePath()
usePageMeta(() => t.value.nav.blog)

const { data: posts } = await useAsyncData(
  () => `posts-${locale.value}`,
  () => queryCollection(locale.value === 'pt' ? 'blog_pt' : 'blog_en').order('order', 'ASC').all()
)
const file = (path: string) => `${path.split('/').pop()}.md`
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.nav.blog" :title="t.blog.title" :intro="t.blog.intro" />
    <OsWindow title="docs/" :status="`${posts?.length ?? 0} .md`">
      <p v-if="!posts?.length">{{ t.blog.empty }}</p>
      <ul v-else class="docs">
        <li v-for="p in posts" :key="p.path">
          <NuxtLink :to="localePath(p.path)">
            <span class="icon" aria-hidden="true">MD</span>
            <span class="text">
              <span class="label muted">{{ file(p.path) }} · {{ p.tag }}<template v-if="p.draft"> · {{ t.blog.soon }}</template></span>
              <h2>{{ p.title }}</h2>
              <span>{{ p.description }}</span>
              <span class="label read">{{ t.blog.read }} ▶</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </OsWindow>
  </section>
</template>

<style scoped>
.docs { margin: 0; padding: 4px; list-style: none; background: var(--papel); box-shadow: var(--fundo); }
li + li { border-top: 1px dashed var(--filete); }
a { display: flex; gap: 20px; padding: 20px clamp(8px, 2vw, 20px); color: var(--grafite); text-decoration: none; }
a:hover, a:focus-visible { background: #efeee8; }
a:hover h2 { color: var(--laranja); }
.icon { flex: none; display: none; place-items: end center; width: 48px; height: 60px; padding-bottom: 8px; background: var(--branco); border: 2px solid var(--grafite); clip-path: polygon(0 0, 68% 0, 100% 26%, 100% 100%, 0 100%); font: 600 13px var(--mono); color: var(--laranja); }
.text { display: grid; gap: 8px; min-width: 0; }
.read { color: var(--laranja); }
@media (min-width: 600px) { .icon { display: grid; } }
</style>
