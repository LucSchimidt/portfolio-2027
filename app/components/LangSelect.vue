<script setup lang="ts">
const { locale, locales } = useI18n()
const switchPath = useSwitchLocalePath()
const label = computed(() => (locale.value === 'pt' ? 'Idioma' : 'Language'))

const change = (e: Event) => navigateTo(switchPath((e.target as HTMLSelectElement).value as 'en' | 'pt'))
</script>

<template>
  <label class="lang">
    <span class="sr">{{ label }}</span>
    <select :value="locale" @change="change">
      <option v-for="l in locales" :key="l.code" :value="l.code" :lang="l.language">{{ l.name }}</option>
    </select>
  </label>
</template>

<style scoped>
.lang { position: relative; display: inline-block; }
.lang::after { content: '▼'; position: absolute; right: 10px; top: 50%; translate: 0 -50%; font-size: 9px; pointer-events: none; }
select {
  appearance: none; min-height: 44px; padding: 0 28px 0 12px;
  border: 0; border-radius: 0; box-shadow: var(--fundo); background: var(--papel); color: var(--grafite);
  font: 600 12px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; cursor: pointer;
}
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
