import { computed, ref, watch } from 'vue'

/** Client-side filtering and selection for the station locator. */
export function useStationSearch(stations) {
  const query = ref('')
  const type = ref('all')
  const availableOnly = ref(false)
  const nearest = [...stations].sort((a, b) => a.distance - b.distance)[0]
  const selectedId = ref(nearest?.id ?? null)

  const results = computed(() => {
    const term = query.value.trim().toLowerCase()
    return stations
      .filter((s) => type.value === 'all' || s.type === type.value)
      .filter((s) => !availableOnly.value || s.available > 0)
      .filter((s) => !term || [s.name, s.area, s.address, s.pincode].some((v) => v.toLowerCase().includes(term)))
      .sort((a, b) => a.distance - b.distance)
  })

  const selected = computed(() => results.value.find((s) => s.id === selectedId.value) ?? null)

  watch(results, (list) => {
    if (!list.some((s) => s.id === selectedId.value)) selectedId.value = list[0]?.id ?? null
  })

  const select = (id) => (selectedId.value = id)
  const reset = () => {
    query.value = ''
    type.value = 'all'
    availableOnly.value = false
  }

  return { query, type, availableOnly, selectedId, results, selected, select, reset }
}
