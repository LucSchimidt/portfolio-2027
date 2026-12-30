import { site } from '~/data/site'

export function useSite() {
  const { locale } = useI18n()
  return computed(() => site[locale.value])
}

export function usePageMeta(title: () => string) {
  const t = useSite()
  const full = () => (title() ? `${title()} · Lucas Schimidt` : t.value.meta.title)
  useSeoMeta({
    title: full,
    ogTitle: full,
    description: () => t.value.meta.description,
    ogDescription: () => t.value.meta.description
  })
}
