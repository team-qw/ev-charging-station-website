<script setup>
import { nextTick, ref, watch } from 'vue'
import { MapPinOff, Search, X } from '@lucide/vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StationListItem from '@/components/network/StationListItem.vue'
import StationMap from '@/components/network/StationMap.vue'
import StationDetail from '@/components/network/StationDetail.vue'
import { chargerTypes, networkCity, popularSearches, stations } from '@/data/stations'
import { useStationSearch } from '@/composables/useStationSearch'

const { query, type, availableOnly, selectedId, results, selected, select, reset } = useStationSearch(stations)
const filters = [{ id: 'all', label: 'All' }, ...Object.entries(chargerTypes).map(([id, t]) => ({ id, label: t.label }))]
const list = ref(null)

// Keep the selected station visible inside the scrolling list without moving the page.
watch(selectedId, async (id) => {
  await nextTick()
  const box = list.value
  const item = box?.querySelector(`[data-id="${id}"]`)
  if (!item) return
  const top = item.offsetTop
  const bottom = top + item.offsetHeight
  if (top < box.scrollTop) box.scrollTo({ top: top - 8, behavior: 'smooth' })
  else if (bottom > box.scrollTop + box.clientHeight) box.scrollTo({ top: bottom - box.clientHeight + 8, behavior: 'smooth' })
})
</script>

<template>
  <section id="network" class="section-y bg-mist">
    <div class="container-x">
      <SectionHeading
        eyebrow="Our Network"
        title="Find a charger"
        accent="near you"
        :description="`Explore live availability across ${networkCity}. Search by neighbourhood, street or PIN code.`"
      />

      <div v-reveal="100" class="mt-12 grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift lg:grid-cols-[25rem_1fr]">
        <div class="flex min-w-0 flex-col lg:h-[44rem]">
          <div class="space-y-4 border-b border-line p-5 sm:p-6">
            <div role="search" class="relative">
              <label for="station-search" class="sr-only">Search for a location</label>
              <Search class="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="station-search"
                v-model="query"
                type="text"
                autocomplete="off"
                placeholder="Search area, street or PIN code"
                class="field rounded-full! pr-11 pl-12"
              />
              <button
                v-if="query"
                type="button"
                class="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-line"
                aria-label="Clear search"
                @click="query = ''"
              >
                <X class="size-4" />
              </button>
            </div>

            <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by charger type">
              <button
                v-for="f in filters"
                :key="f.id"
                type="button"
                :aria-pressed="type === f.id"
                class="rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors"
                :class="type === f.id ? 'border-navy-900 bg-navy-900 text-white' : 'border-line text-navy-700 hover:border-navy-900'"
                @click="type = f.id"
              >
                {{ f.label }}
              </button>
            </div>

            <div class="flex items-center justify-between gap-3 text-sm">
              <p class="text-muted" aria-live="polite">
                <strong class="text-navy-900">{{ results.length }}</strong>
                {{ results.length === 1 ? 'station' : 'stations' }} found
              </p>
              <label class="flex cursor-pointer items-center gap-2.5 font-medium text-navy-800">
                Available now
                <input v-model="availableOnly" type="checkbox" role="switch" class="peer sr-only" />
                <span class="relative h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-volt-500 peer-focus-visible:ring-4 peer-focus-visible:ring-volt-500/30 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5" />
              </label>
            </div>
          </div>

          <div ref="list" class="thin-scrollbar relative max-h-80 flex-1 overflow-y-auto p-4 sm:p-5 lg:max-h-none">
            <TransitionGroup v-if="results.length" tag="ul" name="list" class="space-y-3">
              <li v-for="station in results" :key="station.id" :data-id="station.id">
                <StationListItem :station="station" :active="station.id === selectedId" @click="select(station.id)" />
              </li>
            </TransitionGroup>
            <div v-else class="flex flex-col items-center px-4 py-8 text-center">
              <span class="grid size-14 place-items-center rounded-full bg-mist text-muted"><MapPinOff class="size-6" aria-hidden="true" /></span>
              <p class="mt-4 font-semibold text-navy-900">No stations match your search</p>
              <p class="mt-1 text-sm text-muted">Try a different area or clear your filters.</p>
              <BaseButton variant="outline" size="sm" class="mt-5" @click="reset">Show all stations</BaseButton>
            </div>
          </div>
        </div>

        <div class="flex min-w-0 flex-col lg:h-[44rem]">
          <div class="h-96 sm:h-[26rem] lg:h-auto lg:min-h-0 lg:flex-1">
            <StationMap :stations="results" :selected="selected" @select="select" />
          </div>
          <div class="lg:min-h-44">
            <Transition name="fade" mode="out-in">
              <StationDetail v-if="selected" :key="selected.id" :station="selected" />
              <p v-else class="p-6 text-sm text-muted">Select a station to see its details.</p>
            </Transition>
          </div>
        </div>
      </div>

      <div v-reveal class="mt-6 flex flex-wrap items-center gap-2 text-sm">
        <span class="mr-1 text-muted">Popular searches:</span>
        <button
          v-for="term in popularSearches"
          :key="term"
          type="button"
          class="rounded-full border border-line bg-white px-3.5 py-1.5 font-medium text-navy-800 transition hover:border-volt-400 hover:text-volt-700"
          @click="reset(); query = term"
        >
          {{ term }}
        </button>
      </div>
    </div>
  </section>
</template>
