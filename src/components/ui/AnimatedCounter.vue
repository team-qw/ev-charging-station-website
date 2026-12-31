<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useInView } from '@/composables/useInView'

const props = defineProps({
  value: { type: Number, required: true },
  decimals: { type: Number, default: 0 },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 1800 },
})

const el = ref(null)
const current = ref(0)
const inView = useInView(el, 0.4)
let frame

const format = (n) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: props.decimals, maximumFractionDigits: props.decimals }) +
  props.suffix

const display = computed(() => format(current.value))

watch(inView, () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    current.value = props.value
    return
  }
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min(Math.max((now - start) / props.duration, 0), 1)
    current.value = props.value * (1 - Math.pow(1 - t, 4))
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
})

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span ref="el" class="tabular-nums">
    <span class="sr-only">{{ format(value) }}</span>
    <span aria-hidden="true">{{ display }}</span>
  </span>
</template>
