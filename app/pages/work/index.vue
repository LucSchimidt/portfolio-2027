<script setup lang="ts">
const t = useSite()
usePageMeta(() => t.value.nav.work)

const localePath = useLocalePath()
const { locale } = useI18n()
const { data } = await useProjects()
const items = computed(() => data.value ?? [])
const current = useState('crate', () => 0)
const selected = computed(() => items.value[current.value] ?? items.value[0])
const pathOf = (slug: string) => localePath(`/work/${slug}`)

const preview = computed(() => {
  const p = selected.value
  if (!p) return ''
  const pt = locale.value === 'pt'
  return [
    `export default {`,
    `  ${pt ? 'nome' : 'name'}: '${p.title.replaceAll("'", '’')}',`,
    `  ${pt ? 'tipo' : 'type'}: '${p.kind}',`,
    `  ${pt ? 'problema' : 'problem'}: '${p.problem.replaceAll("'", '’')}'`,
    '}'
  ].join('\n')
})

// o primeiro toque escolhe o disquete, o segundo abre
function pick(e: MouseEvent, i: number) {
  if (e.ctrlKey || e.metaKey || e.shiftKey || i === current.value) return
  e.preventDefault()
  current.value = i
}
function focused(e: FocusEvent, i: number) {
  if ((e.target as HTMLElement).matches(':focus-visible')) current.value = i
}
</script>

<template>
  <section class="wrap page">
    <PageHead :path="t.work.side" :title="t.work.title" :intro="t.work.intro" />
    <OsWindow v-if="!items.length" :title="`A:\\${t.work.side}`"><p>{{ t.work.empty }}</p></OsWindow>
    <div v-else class="cols">
      <OsWindow :title="`A:\\${t.work.side}`" :status="t.crate.hint">
        <ul class="disks">
          <li v-for="(p, i) in items" :key="p.slug">
            <NuxtLink v-slot="{ href, navigate }" :to="pathOf(p.slug)" custom>
              <a
                :href="href" :class="{ on: i === current }" :aria-current="i === current ? 'true' : undefined"
                @click="pick($event, i); navigate($event)" @focus="focused($event, i)"
              >
                <FloppyDisk :name="p.title" :index="i" />
                <span>{{ p.slug }}</span>
              </a>
            </NuxtLink>
          </li>
        </ul>
      </OsWindow>

      <OsWindow v-if="selected" class="peek" :title="`${selected.slug}.ts`" :status="selected.draft ? t.work.placeholder : undefined" :style="{ viewTransitionName: `win-${selected.slug}` }">
        <div aria-live="polite">
          <CodeView :key="selected.slug + locale" :code="preview" typed />
        </div>
        <NuxtLink class="btn btn-primary open" :to="pathOf(selected.slug)"><span aria-hidden="true">▶</span>{{ t.crate.open }}</NuxtLink>
      </OsWindow>
    </div>
  </section>
</template>

<style scoped>
.cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: start; }
.disks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(6px, 2vw, 20px); margin: 0; padding: clamp(8px, 2vw, 20px); list-style: none; background: var(--papel); box-shadow: var(--fundo); }
.disks a { display: grid; gap: 8px; justify-items: center; padding: 6px; color: var(--grafite); text-decoration: none; }
.disks a > span { max-width: 100%; padding: 1px 4px; overflow-wrap: anywhere; text-align: center; font: 400 12px/1.4 var(--mono); }
.disks a .floppy { transition: translate .15s steps(3); }
.disks a:hover .floppy { translate: 0 -6px; }
.disks a.on > span { background: var(--laranja); color: var(--branco); }
.disks a.on .floppy { translate: 0 -10px; }
.open { width: 100%; margin-top: 16px; }
@media (min-width: 900px) { .cols { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } }
</style>
