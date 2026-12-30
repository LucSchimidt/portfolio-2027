<script setup lang="ts">
type Mode = 'arrow' | 'hand' | 'text'

const el = ref<HTMLElement>()
const mode = ref<Mode>('arrow')
const visible = ref(false)

function modeFor(target: EventTarget | null): Mode {
  if (!(target instanceof Element)) return 'arrow'
  if (target.closest('input, textarea')) return 'text'
  return target.closest('a, button, select, label, summary') ? 'hand' : 'arrow'
}

function move(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !el.value) return
  // só esconde o cursor do sistema depois que o nosso já tem posição
  document.documentElement.classList.add('has-cursor')
  el.value.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
  mode.value = modeFor(e.target)
  visible.value = true
}
const leave = () => { visible.value = false }

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches) return
  window.addEventListener('pointermove', move)
  document.documentElement.addEventListener('pointerleave', leave)
})
onUnmounted(() => {
  window.removeEventListener('pointermove', move)
  document.documentElement.removeEventListener('pointerleave', leave)
  document.documentElement.classList.remove('has-cursor')
})
</script>

<template>
  <div ref="el" class="pointer" :class="[`is-${mode}`, { visible }]" aria-hidden="true">
    <!-- seta e mãozinha em pixels; o canto da seta e a ponta do dedo são o ponto do clique -->
    <svg class="arrow" width="20" height="30" viewBox="0 0 12 18" shape-rendering="crispEdges">
      <path d="M0 0H1V1H2V2H3V3H4V4H5V5H6V6H7V7H8V8H9V9H10V10H11V11H7V13H8V15H9V17H6V15H5V13H3V14H2V15H0Z" fill="#1b1a17" />
      <path d="M1 2H2V3H3V4H4V5H5V6H6V7H7V8H8V9H9V10H6V13H7V15H8V16H7V15H6V13H5V11H3V12H2V13H1Z" fill="#fff" />
    </svg>
    <svg class="hand" width="28" height="32" viewBox="0 0 14 16" shape-rendering="crispEdges">
      <path d="M4 0H6V1H7V6H9V7H11V8H13V9H14V13H13V15H12V16H5V15H4V13H3V12H2V11H1V10H0V8H2V9H3V10H4Z" fill="#1b1a17" />
      <path d="M5 1H6V9H7V7H8V10H9V8H10V10H11V9H12V10H13V13H12V15H5V13H4V12H3V11H2V10H1V9H2V10H3V11H5Z" fill="#fff" />
    </svg>
  </div>
</template>

<style scoped>
.pointer { position: fixed; top: 0; left: 0; z-index: 100; pointer-events: none; opacity: 0; }
.pointer.visible { opacity: 1; }
.pointer.is-text { opacity: 0; }
svg { position: absolute; top: 0; display: none; }
.arrow { left: 0; }
.hand { left: -10px; }
.is-arrow .arrow, .is-hand .hand { display: block; }
</style>
