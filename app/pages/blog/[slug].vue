<script setup lang="ts">
const t = useSite()
const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const { data: post } = await useAsyncData(
  () => `post-${locale.value}-${route.params.slug}`,
  () => queryCollection(locale.value === 'pt' ? 'blog_pt' : 'blog_en').path(`/blog/${route.params.slug}`).first()
)
if (!post.value) throw createError({ statusCode: 404, fatal: true })
usePageMeta(() => post.value?.title ?? '')
useSeoMeta({ description: () => post.value?.description })

const date = computed(() => new Date(`${post.value?.date}T12:00:00`).toLocaleDateString(locale.value === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'long' }))
</script>

<template>
  <article v-if="post" class="wrap page post">
    <NuxtLink class="label back" :to="localePath('/blog')">◀ {{ t.blog.back }}</NuxtLink>
    <OsWindow :title="`docs/${route.params.slug}.md`">
      <div class="sheet">
        <p class="label muted">{{ post.tag }} · {{ date }}<template v-if="post.draft"> · {{ t.blog.soon }}</template></p>
        <h1>{{ post.title }}</h1>
        <p class="lead">{{ post.description }}</p>
        <ContentRenderer :value="post" class="md" />
      </div>
    </OsWindow>
  </article>
</template>

<style scoped>
.post { max-width: 860px; }
.back { justify-self: start; display: inline-flex; align-items: center; min-height: 44px; }
.sheet { min-width: 0; padding: clamp(16px, 5vw, 56px); background: var(--papel); box-shadow: var(--fundo); }
h1 { margin-block: 12px; font-size: clamp(1.5rem, 5.5vw, 2.5rem); line-height: 1.15; font-weight: 800; }
.lead { padding-bottom: 20px; border-bottom: 2px solid var(--grafite); font-size: 1.125rem; color: var(--chumbo); }
.md { font-size: 1.0625rem; line-height: 1.7; }
.md :deep(p) { margin: 1em 0; }
.md :deep(h2) { margin: 1.8em 0 .5em; font-size: 1.25rem; }
/* o título vira âncora: não precisa parecer link */
.md :deep(h2 a) { color: inherit; text-decoration: none; }
.md :deep(ul) { padding-left: 1.2em; }
.md :deep(li) { margin: .4em 0; }
.md :deep(code) { font-family: var(--mono); font-size: .9em; background: var(--painel); padding: 1px 4px; }
.md :deep(pre) { margin: 1.2em 0; padding: 16px; overflow-x: auto; background: #17161a !important; color: #ece9e2; box-shadow: var(--fundo); font-size: 13px; line-height: 1.7; }
.md :deep(pre code) { display: block; width: max-content; min-width: 100%; padding: 0; background: none; font-size: inherit; }
.md :deep(.line) { display: block; min-height: 1.7em; }
</style>
