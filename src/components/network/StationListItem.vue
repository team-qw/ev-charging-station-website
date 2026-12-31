<script setup>
import { Zap } from '@lucide/vue'
import { chargerTypes } from '@/data/stations'

defineProps({
  station: { type: Object, required: true },
  active: Boolean,
})
</script>

<template>
  <button
    type="button"
    :aria-pressed="active"
    class="flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300"
    :class="active ? 'border-volt-400 bg-volt-50 shadow-soft' : 'border-line bg-white hover:border-slate-300 hover:bg-mist/60'"
  >
    <span
      class="hidden size-11 shrink-0 place-items-center sm:grid rounded-xl transition-colors"
      :class="active ? 'bg-navy-900 text-volt-400' : 'bg-mist text-navy-700'"
    >
      <Zap class="size-5" aria-hidden="true" />
    </span>
    <span class="min-w-0 flex-1">
      <span class="flex items-baseline justify-between gap-2">
        <span class="font-semibold text-navy-900">{{ station.name }}</span>
        <span class="shrink-0 text-xs font-medium text-muted">{{ station.distance }} km</span>
      </span>
      <span class="mt-0.5 block text-sm text-muted">{{ chargerTypes[station.type].label }} · {{ station.power }} kW · ₹{{ station.price }}/kWh</span>
      <span class="mt-2 flex items-center gap-2 text-xs font-semibold" :class="station.available ? 'text-volt-700' : 'text-amber-700'">
        <span class="size-1.5 rounded-full bg-current" />
        {{ station.available ? `${station.available} of ${station.total} bays free` : 'All bays in use' }}
      </span>
    </span>
  </button>
</template>
