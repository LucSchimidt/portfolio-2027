<script setup lang="ts">
const t = useSite()
usePageMeta(() => t.value.nav.contact)
</script>

<template>
  <ContactDeck :t="t" />
</template>
