<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <header>
    <div class="wrap bar">
      <NuxtLink class="mark" :to="localePath('/')">Lucas Schimidt</NuxtLink>
      <!-- no computador o seletor fica na barra de tarefas -->
      <LangSelect class="top-lang" />
    </div>
  </header>
</template>

<style scoped>
header { background: var(--painel); box-shadow: inset 0 -1px 0 #8b887f, 0 1px 0 var(--grafite); }
.bar { display: flex; flex-direction: column; align-items: center; gap: 4px; padding-block: 8px; }
.mark { display: inline-flex; align-items: center; min-height: 44px; font: 800 clamp(18px, 5vw, 24px)/1 var(--display); font-stretch: 125%; text-transform: uppercase; color: var(--grafite); text-decoration: none; }
@media (min-width: 900px) { .top-lang { display: none; } }
</style>
