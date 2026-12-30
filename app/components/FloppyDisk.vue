<script setup lang="ts">
defineProps<{ name: string, index: number }>()
</script>

<template>
  <div class="floppy" :class="`f${index % 3}`" aria-hidden="true">
    <div class="shutter"><i /></div>
    <div class="sticker"><span>{{ name }}</span><small>1.44 MB</small></div>
  </div>
</template>

<style scoped>
.floppy { container-type: inline-size; position: relative; width: 100%; aspect-ratio: 1; background: #2b2a2f; clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%); box-shadow: inset 2px 2px 0 rgba(255,255,255,.22), inset -3px -3px 0 rgba(0,0,0,.45); }
.f1 { background: var(--laranja); }
.f2 { background: #56616b; }
.shutter { position: absolute; top: 0; left: 22%; width: 56%; height: 32%; background: linear-gradient(90deg, #d9d8d4, #a5a49f); }
.shutter i { position: absolute; top: 14%; bottom: 14%; right: 16%; width: 18%; background: #2b2a2f; }
.sticker { position: absolute; left: 8%; right: 8%; bottom: 0; height: 54%; display: flex; flex-direction: column; justify-content: space-between; padding: 8cqi 6cqi 5cqi; background: repeating-linear-gradient(transparent 0 10cqi, rgba(27,26,23,.14) 10cqi 10.8cqi), var(--papel); border-top: 7cqi solid var(--ambar); color: var(--grafite); }
.sticker span { font: 800 10cqi/1.1 var(--display); font-stretch: 90%; text-transform: uppercase; overflow-wrap: anywhere; }
.sticker small { font: 600 7cqi var(--mono); }
</style>
