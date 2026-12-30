<script setup lang="ts">
import type { site } from '~/data/site'
defineProps<{ t: typeof site.en }>()
const files = ['product.vue', 'infra.yml', 'agents.md', 'api.ts']
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.nav.services" :title="t.services.title" :intro="t.services.intro" />
    <ul class="grid">
      <li v-for="(s, i) in t.services.items" :key="s.name">
        <OsWindow class="mod" :title="files[i]!" :status="`${t.services.channel} 0${i + 1}`">
          <div class="copy">
            <h2>{{ s.name }}</h2>
            <p>{{ s.text }}</p>
            <ul class="list"><li v-for="item in s.list" :key="item">{{ item }}</li></ul>
            <ul class="tags"><li v-for="tag in s.tags" :key="tag">{{ tag }}</li></ul>
          </div>
        </OsWindow>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); margin: 0; padding: 0; list-style: none; }
.grid > li { display: grid; min-width: 0; }
.copy { display: grid; gap: 14px; }
.list { margin: 0; padding: 8px 12px; list-style: none; background: var(--papel); box-shadow: var(--fundo); font-size: 15px; }
.list li { position: relative; padding: 6px 0 6px 28px; }
.list li::before { content: '[x]'; position: absolute; left: 0; color: var(--laranja); font: 600 12px/2 var(--mono); }
</style>
