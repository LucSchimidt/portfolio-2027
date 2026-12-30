<script setup lang="ts">
const t = useSite()
usePageMeta(() => t.value.nav.services)
</script>

<template>
  <ServiceChannels :t="t" />
</template>
