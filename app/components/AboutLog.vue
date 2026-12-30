<script setup lang="ts">
import type { site } from '~/data/site'
const props = defineProps<{ t: typeof site.en }>()

const infra = computed(() => props.t.about.infra.map(([k, v]) => `${k.toLowerCase()}: '${v}'`).join('\n'))
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.nav.about" :title="t.about.title" :intro="t.about.text" />
    <div class="bio">
      <p class="more">{{ t.about.more }}</p>
      <OsWindow class="photo" title="lucas.jpg" status="1122 × 1402">
        <div class="frame">
          <img src="/lucas-schimidt.webp" width="1122" height="1402" alt="Lucas Schimidt">
        </div>
      </OsWindow>
    </div>

    <div class="cols">
      <OsWindow title="git log --career">
        <ol>
          <li v-for="(j, i) in t.about.jobs" :key="j.where">
            <p class="commit" aria-hidden="true">* commit {{ ['a7f3c1e', '9b2d4f0', '5e8a1c7', '3c6f9a2', '1d0b7e4'][i] }}</p>
            <p class="label muted">{{ j.when }}</p>
            <h2>{{ j.where }}</h2>
            <strong>{{ j.role }}</strong>
            <p>{{ j.text }}</p>
          </li>
        </ol>
      </OsWindow>
      <div class="side">
        <OsWindow class="yml" title="infra-gcp.yml">
          <h2 class="sr">{{ t.about.infraTitle }}</h2>
          <CodeView :code="`# ${t.about.infraTitle}\n${infra}`" />
        </OsWindow>
        <OsWindow title="edu.txt">
          <h2>{{ t.about.eduTitle }}</h2>
          <ul>
            <li v-for="[name, when] in t.about.edu" :key="name"><span>{{ name }}</span><span class="label muted">{{ when }}</span></li>
          </ul>
        </OsWindow>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bio { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: start; }
.more { max-width: 34em; font-size: 1.125rem; }
.photo { width: min(100%, 340px); justify-self: center; }
.photo :deep(.os-body) { padding: 4px; }
.frame { box-shadow: var(--fundo); padding: 2px; }
/* a foto aparece em faixas, como imagem carregando na internet discada */
img { display: block; width: 100%; height: auto; animation: load 1.4s steps(14, end) both; }
@keyframes load { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@media (min-width: 800px) { .bio { grid-template-columns: minmax(0, 1fr) 340px; gap: 48px; } }
.cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: start; }
ol { margin: 0; padding: 0; list-style: none; }
ol li { display: grid; gap: 4px; padding: 0 0 20px 16px; border-left: 2px solid var(--filete); }
ol li:last-child { padding-bottom: 0; }
.commit { font: 600 12px var(--mono); color: var(--laranja); }
.side { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.yml :deep(.os-body) { padding: 0; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
ul { margin: 8px 0 0; padding: 0; list-style: none; }
ul li { display: flex; justify-content: space-between; gap: 12px; padding-block: 8px; border-top: 1px dashed var(--filete); }
ul li span:last-child { flex: none; }
@media (min-width: 900px) { .cols { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); } }
</style>
