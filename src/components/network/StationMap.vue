<script setup>
import { computed, ref } from 'vue'
import { LocateFixed, Minus, Plus, Zap } from '@lucide/vue'

const props = defineProps({
  stations: { type: Array, required: true },
  selected: Object,
})
const emit = defineEmits(['select'])

const origin = { x: 46, y: 58 }
const zoom = ref(1)
const zoomBy = (step) => (zoom.value = Math.min(1.8, Math.max(1, +(zoom.value + step).toFixed(1))))

const transformOrigin = computed(() => (props.selected ? `${props.selected.x}% ${props.selected.y}%` : '50% 50%'))

const route = computed(() => {
  if (!props.selected) return ''
  const { x, y } = props.selected
  return `M${origin.x} ${origin.y} L${x} ${origin.y} L${x} ${y}`
})

// Deterministic minor streets for the stylised basemap.
const streets = Array.from({ length: 22 }, (_, i) => i * 40 - 40)
const labels = [
  { text: 'Cubbon Park', x: 36, y: 50 },
  { text: 'Ulsoor Lake', x: 56, y: 34 },
  { text: 'Bellandur', x: 76, y: 76 },
]
</script>

<template>
  <div class="relative isolate h-full overflow-hidden bg-navy-900">
    <div
      class="absolute inset-0 transition-transform duration-700 ease-premium"
      :style="{ transform: `scale(${zoom})`, transformOrigin }"
    >
      <svg viewBox="0 0 1000 800" preserveAspectRatio="none" class="absolute inset-0 size-full" aria-hidden="true">
        <g transform="rotate(-12 500 400)" class="stroke-white/[0.05]" stroke-width="2">
          <line v-for="s in streets" :key="`h${s}`" x1="-300" :y1="s" x2="1300" :y2="s" />
          <line v-for="s in [...streets, 840, 880, 920, 960, 1000, 1040]" :key="`v${s}`" :x1="s" y1="-300" :x2="s" y2="1100" />
        </g>
        <path d="M290 330c60-40 130-10 140 50s-50 110-110 90-80-100-30-140z" class="fill-volt-500/15" />
        <path d="M120 520c50-20 110 10 100 60s-90 70-120 30-20-75 20-90z" class="fill-volt-500/12" />
        <path d="M520 280c40-15 80 5 75 35s-60 40-85 20-20-45 10-55z" class="fill-sky-500/20" />
        <path d="M660 560c70-30 170-10 180 30s-80 60-140 45-90-55-40-75z" class="fill-sky-500/20" />
        <path d="M380 40c30-10 70 10 60 35s-60 30-75 10-10-38 15-45z" class="fill-sky-500/20" />
        <g fill="none" stroke-linecap="round" class="stroke-navy-600" stroke-width="7">
          <path d="M470 -20C480 150 520 260 500 380S600 560 780 820" />
          <path d="M-20 250C200 300 350 380 500 380S800 380 1020 430" />
          <path d="M500 380C450 480 400 560 330 820" />
          <path d="M500 380C600 300 700 200 860 -20" />
        </g>
        <path d="M480 130C720 120 900 260 880 430S700 640 520 630 180 560 190 400 260 140 480 130z" fill="none" class="stroke-navy-600/80" stroke-width="10" />
      </svg>
      <span
        v-for="l in labels"
        :key="l.text"
        class="pointer-events-none absolute hidden -translate-1/2 text-[10px] sm:block font-bold tracking-[0.2em] whitespace-nowrap text-slate-400/60 uppercase"
        :style="{ left: `${l.x}%`, top: `${l.y}%` }"
        aria-hidden="true"
      >
        {{ l.text }}
      </span>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" aria-hidden="true">
        <path v-if="route" :d="route" fill="none" class="stroke-volt-400" stroke-width="3" stroke-dasharray="6 6" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
      </svg>

      <span class="absolute -translate-1/2" :style="{ left: `${origin.x}%`, top: `${origin.y}%` }" title="Your location">
        <span class="absolute inset-0 animate-pulse-ring rounded-full bg-sky-400" />
        <span class="relative block size-4 rounded-full border-[3px] border-white bg-sky-500 shadow-lg" />
      </span>

      <TransitionGroup name="pin">
        <button
          v-for="station in stations"
          :key="station.id"
          type="button"
          class="group absolute -translate-1/2 rounded-full"
          :class="selected?.id === station.id ? 'z-20' : 'z-10 hover:z-20'"
          :style="{ left: `${station.x}%`, top: `${station.y}%` }"
          :aria-label="`Select ${station.name}`"
          :aria-pressed="selected?.id === station.id"
          @click="emit('select', station.id)"
        >
          <span v-if="selected?.id === station.id" class="absolute inset-0 animate-pulse-ring rounded-full bg-volt-400" />
          <span
            class="relative grid place-items-center rounded-full border-2 shadow-lg transition-all duration-300 ease-premium group-hover:scale-110"
            :class="[
              selected?.id === station.id ? 'size-11 border-white bg-volt-400 text-navy-950' : 'size-8 border-navy-900',
              selected?.id !== station.id && (station.available ? 'bg-white text-navy-900' : 'bg-amber-400 text-navy-950'),
            ]"
          >
            <Zap class="size-4 fill-current" aria-hidden="true" />
          </span>
          <span
            class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-white px-2.5 py-1 text-xs font-bold whitespace-nowrap text-navy-900 shadow-lg transition-opacity"
            :class="selected?.id === station.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'"
          >
            {{ station.power }} kW
          </span>
        </button>
      </TransitionGroup>
    </div>

    <div class="absolute right-3 bottom-3 z-30 flex overflow-hidden sm:top-4 sm:right-4 sm:bottom-auto sm:flex-col rounded-xl border border-white/10 bg-navy-950/70 text-white backdrop-blur">
      <button type="button" class="grid size-10 place-items-center transition hover:bg-white/10 disabled:opacity-40" aria-label="Zoom in" :disabled="zoom >= 1.8" @click="zoomBy(0.4)">
        <Plus class="size-4.5" />
      </button>
      <button type="button" class="grid size-10 place-items-center border-x border-white/10 sm:border-x-0 sm:border-y transition hover:bg-white/10 disabled:opacity-40" aria-label="Zoom out" :disabled="zoom <= 1" @click="zoomBy(-0.4)">
        <Minus class="size-4.5" />
      </button>
      <button type="button" class="grid size-10 place-items-center transition hover:bg-white/10" aria-label="Reset map view" @click="zoom = 1">
        <LocateFixed class="size-4.5" />
      </button>
    </div>

    <ul class="absolute top-4 left-4 z-30 hidden gap-4 rounded-full border border-white/10 bg-navy-950/70 px-4 py-2 text-xs text-slate-200 backdrop-blur sm:flex">
      <li class="flex items-center gap-2"><span class="size-2 rounded-full bg-white" />Available</li>
      <li class="flex items-center gap-2"><span class="size-2 rounded-full bg-amber-400" />Busy</li>
      <li class="flex items-center gap-2"><span class="size-2 rounded-full bg-sky-400" />You</li>
    </ul>
  </div>
</template>

<style scoped>
.pin-enter-active,
.pin-leave-active {
  transition:
    opacity 0.3s ease,
    scale 0.3s ease;
}
.pin-enter-from,
.pin-leave-to {
  opacity: 0;
  scale: 0.5;
}
</style>
