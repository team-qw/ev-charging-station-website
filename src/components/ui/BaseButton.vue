<script setup>
import { computed } from 'vue'
import { ArrowRight, LoaderCircle } from '@lucide/vue'

const props = defineProps({
  href: String,
  type: { type: String, default: 'button' },
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  icon: [Object, Function],
  arrow: Boolean,
  loading: Boolean,
  block: Boolean,
})

const variants = {
  primary: 'bg-volt-400 text-navy-950 hover:bg-volt-300 hover:shadow-glow',
  dark: 'bg-navy-900 text-white hover:bg-navy-700 hover:shadow-lift',
  outline: 'border border-navy-900/15 bg-white text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white',
  glass: 'border border-white/20 bg-white/5 text-white backdrop-blur hover:border-white/50 hover:bg-white/10',
}
const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

const classes = computed(() => [
  variants[props.variant],
  sizes[props.size],
  props.block && 'w-full',
])
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : loading"
    :class="classes"
    class="group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ease-premium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
  >
    <LoaderCircle v-if="loading" class="size-4.5 animate-spin" aria-hidden="true" />
    <component :is="icon" v-else-if="icon" class="size-4.5" aria-hidden="true" />
    <slot />
    <ArrowRight
      v-if="arrow && !loading"
      class="size-4.5 transition-transform duration-300 group-hover/btn:translate-x-1"
      aria-hidden="true"
    />
  </component>
</template>
