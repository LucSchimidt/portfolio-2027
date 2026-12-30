export function useProjects() {
  const { locale } = useI18n()
  return useAsyncData(
    () => `projects-${locale.value}`,
    () => queryCollection(locale.value === 'pt' ? 'work_pt' : 'work_en').order('order', 'ASC').all(),
    { transform: list => list.map(p => ({ ...p, slug: p.path.split('/').pop()! })) }
  )
}
