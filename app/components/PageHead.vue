<script setup lang="ts">
defineProps<{ path: string, title: string, intro: string }>()
</script>

<template>
  <header class="head">
    <p class="prompt" aria-hidden="true">C:\LUCAS\{{ path }}&gt;<span /></p>
    <div v-if="$slots.action" class="action"><slot name="action" /></div>
    <h1>{{ title }}</h1>
    <p class="intro">{{ intro }}</p>
  </header>
</template>

<style scoped>
.head { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px 16px; }
.head > :not(.prompt, .action) { grid-column: 1 / -1; }
.action { grid-area: 1 / 2; }
.prompt { font: 600 13px/1.4 var(--mono); color: var(--laranja); text-transform: uppercase; overflow-wrap: anywhere; }
.prompt span { display: inline-block; width: .6em; height: 1.1em; margin-left: 4px; vertical-align: -2px; background: currentColor; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
h1 { font-size: clamp(1.75rem, 7vw, 3.25rem); line-height: 1.05; font-weight: 800; text-transform: uppercase; }
.intro { max-width: 40em; font-size: 1.0625rem; }
</style>
