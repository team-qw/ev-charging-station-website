<script setup>
import { brand } from '@/data/site'

defineProps({ light: Boolean })
</script>

<template>
  <a href="#home" class="group inline-flex items-center gap-2.5" :aria-label="`${brand.name} home`">
    <span
      class="grid size-9 place-items-center rounded-[11px] transition-transform duration-500 ease-premium group-hover:rotate-[-8deg]"
      :class="light ? 'bg-volt-400 text-navy-950' : 'bg-navy-900 text-volt-400'"
    >
      <svg viewBox="0 0 40 40" class="size-9" fill="currentColor" aria-hidden="true">
        <path d="M22.5 7 11 22.5h7.5L17 33l12-16h-8z" />
      </svg>
    </span>
    <span class="font-display text-xl font-semibold tracking-tight" :class="light ? 'text-white' : 'text-navy-900'">
      {{ brand.name }}
    </span>
  </a>
</template>
