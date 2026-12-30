<script setup lang="ts">
// com closeLabel, o menos e o X viram botões de verdade; sem ele são só enfeite
defineProps<{ title: string, status?: string, closeLabel?: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div class="os">
    <div class="os-bar">
      <span class="os-title" aria-hidden="true">{{ title }}</span>
      <span v-if="closeLabel" class="os-ctl">
        <button type="button" :aria-label="closeLabel" @click="$emit('close')">_</button>
        <button type="button" :aria-label="closeLabel" @click="$emit('close')">×</button>
      </span>
      <span v-else class="os-ctl" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span>
    </div>
    <div class="os-body"><slot /></div>
    <p v-if="status" class="os-status">{{ status }}</p>
  </div>
</template>

<style scoped>
.os { display: flex; flex-direction: column; min-width: 0; padding: 3px; background: var(--painel); box-shadow: var(--alto), 6px 6px 0 rgba(27,26,23,.18); }
.os-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 3px 3px 3px 8px; background: linear-gradient(90deg, var(--grafite), #4a3226 70%, var(--laranja)); color: var(--branco); }
.os-title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 600 13px/1.6 var(--mono); }
.os-ctl { display: flex; gap: 2px; }
.os-ctl :is(i, button) { display: grid; place-items: center; width: 18px; height: 16px; padding: 0; border: 0; background: var(--painel); color: var(--grafite); box-shadow: var(--alto); font: 600 11px/1 var(--mono); font-style: normal; }
.os-ctl button { width: 24px; height: 22px; font-size: 14px; }
.os-ctl button:active { box-shadow: var(--fundo); }
@media (hover: none) { .os-ctl button { width: 36px; height: 32px; } }
.os-body { flex: 1; min-width: 0; padding: clamp(12px, 2.5vw, 24px); }
.os-status { padding: 2px 8px; box-shadow: var(--fundo); font: 400 12px/1.8 var(--mono); color: var(--chumbo); }
</style>
