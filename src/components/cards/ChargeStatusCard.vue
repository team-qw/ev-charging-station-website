<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Zap } from '@lucide/vue'

const level = ref(64)
const radius = 34
const circumference = 2 * Math.PI * radius
const offset = computed(() => circumference * (1 - level.value / 100))
const minutesLeft = computed(() => Math.max(1, Math.round((80 - level.value) * 0.6)))
let timer

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    level.value = level.value >= 79 ? 64 : level.value + 1
  }, 2200)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="w-64 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-lift backdrop-blur-xl" aria-hidden="true">
    <div class="flex items-center justify-between text-xs font-semibold">
      <span class="flex items-center gap-2 text-volt-700">
        <span class="relative flex size-2">
          <span class="absolute inset-0 animate-ping rounded-full bg-volt-500" />
          <span class="relative size-2 rounded-full bg-volt-500" />
        </span>
        Charging now
      </span>
      <span class="text-muted">Bay 04</span>
    </div>
    <div class="mt-4 flex items-center gap-4">
      <div class="relative size-22 shrink-0">
        <svg viewBox="0 0 80 80" class="size-full -rotate-90">
          <circle cx="40" cy="40" :r="radius" fill="none" stroke-width="7" class="stroke-volt-100" />
          <circle
            cx="40"
            cy="40"
            :r="radius"
            fill="none"
            stroke-width="7"
            stroke-linecap="round"
            class="stroke-volt-500 transition-[stroke-dashoffset] duration-1000 ease-premium"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="offset"
          />
        </svg>
        <span class="absolute inset-0 grid place-items-center font-display text-lg font-semibold text-navy-900 tabular-nums">
          {{ level }}%
        </span>
      </div>
      <dl class="space-y-2 text-xs">
        <div>
          <dt class="text-muted">Output</dt>
          <dd class="flex items-center gap-1 font-display text-sm font-semibold text-navy-900">
            <Zap class="size-3.5 fill-volt-500 text-volt-500" />248 kW
          </dd>
        </div>
        <div>
          <dt class="text-muted">To 80%</dt>
          <dd class="font-display text-sm font-semibold text-navy-900">{{ minutesLeft }} min</dd>
        </div>
      </dl>
    </div>
  </div>
</template>
