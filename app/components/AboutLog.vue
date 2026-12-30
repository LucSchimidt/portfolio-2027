<script setup lang="ts">
import type { site } from '~/data/site'
const props = defineProps<{ t: typeof site.en }>()

const infra = computed(() => props.t.about.infra.map(([k, v]) => `${k.toLowerCase()}: '${v}'`).join('\n'))
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.nav.about" :title="t.about.title" :intro="t.about.text">
      <template #action>
        <a class="btn btn-primary" :href="t.about.cv.href" download><span aria-hidden="true">▼</span>{{ t.about.cv.label }}</a>
      </template>
    </PageHead>
    <div class="cols">
      <div class="main">
        <p class="more">{{ t.about.more }}</p>
        <OsWindow class="career" :title="t.about.careerFile">
          <ol>
            <li v-for="j in t.about.jobs" :key="j.where">
              <p class="label muted">{{ j.when }}</p>
              <h2>{{ j.where }}</h2>
              <strong>{{ j.role }}</strong>
              <p>{{ j.text }}</p>
            </li>
          </ol>
        </OsWindow>
      </div>
      <div class="side">
        <OsWindow class="photo" title="lucas.jpg" status="1122 × 1402">
          <div class="frame">
            <img src="/lucas-schimidt.webp" width="1122" height="1402" alt="Lucas Schimidt">
          </div>
        </OsWindow>
        <OsWindow class="yml" title="infra-gcp.yml">
          <h2 class="sr">{{ t.about.infraTitle }}</h2>
          <CodeView :code="`# ${t.about.infraTitle}\n${infra}`" />
        </OsWindow>
        <OsWindow class="edu" title="edu.txt">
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
/* no celular as colunas se desfazem e a foto vem logo depois do texto */
.cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: start; }
.main, .side { display: contents; }
.more { max-width: 34em; font-size: 1.125rem; }
.photo { order: 1; width: min(100%, 340px); justify-self: center; }
.career { order: 2; }
.yml, .edu { order: 3; }
.photo :deep(.os-body) { padding: 4px; }
.frame { box-shadow: var(--fundo); padding: 2px; }
/* a foto aparece em faixas, como imagem carregando na internet discada */
img { display: block; width: 100%; height: auto; animation: load 1.4s steps(14, end) both; }
@keyframes load { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
ol { margin: 0; padding: 0; list-style: none; }
ol li { display: grid; gap: 4px; padding: 0 0 20px 16px; border-left: 2px solid var(--filete); }
ol li:last-child { padding-bottom: 0; }
.yml :deep(.os-body) { padding: 0; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
ul { margin: 8px 0 0; padding: 0; list-style: none; }
ul li { display: flex; justify-content: space-between; gap: 12px; padding-block: 8px; border-top: 1px dashed var(--filete); }
ul li span:last-child { flex: none; }
@media (min-width: 900px) {
  .cols { grid-template-columns: minmax(0, 1fr) minmax(0, 380px); gap: 32px; }
  .main, .side { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-content: start; }
  .photo { width: 100%; }
}
</style>
