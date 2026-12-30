<script setup lang="ts">
import { contact, type site } from '~/data/site'
defineProps<{ t: typeof site.en }>()
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.nav.contact" :title="t.contact.title" :intro="t.contact.text" />
    <div class="row">
      <a class="btn btn-primary" :href="contact.linkedin" rel="noopener">{{ t.contact.linkedin }}</a>
      <a class="btn" :href="contact.github" rel="noopener">{{ t.contact.github }}</a>
    </div>
    <OsWindow class="steps" title="README.txt">
      <h2>{{ t.contact.stepsTitle }}</h2>
      <ol>
        <li v-for="([title, text], i) in t.contact.steps" :key="title">
          <span class="num">0{{ i + 1 }}</span>
          <div><h3>{{ title }}</h3><p>{{ text }}</p></div>
        </li>
      </ol>
    </OsWindow>
  </section>
</template>

<style scoped>
.steps { max-width: 720px; }
ol { margin: 0; padding: 0; list-style: none; }
li { display: flex; gap: 16px; padding-block: 16px; border-bottom: 1px dashed var(--filete); }
.num { font: 800 24px/1 var(--display); font-stretch: 125%; color: var(--laranja); }
</style>
