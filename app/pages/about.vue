<script setup lang="ts">
const t = useSite()
usePageMeta(() => t.value.nav.about)
</script>

<template>
  <AboutLog :t="t" />
</template>
