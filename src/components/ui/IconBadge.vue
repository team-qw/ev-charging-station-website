<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  dark: Boolean,
})
</script>

<template>
  <span
    class="grid size-12 shrink-0 place-items-center rounded-2xl transition-all duration-300 ease-premium group-hover:scale-105"
    :class="
      dark
        ? 'bg-volt-400/12 text-volt-300 ring-1 ring-volt-400/25 group-hover:bg-volt-400 group-hover:text-navy-950'
        : 'bg-volt-50 text-volt-700 ring-1 ring-volt-100 group-hover:bg-navy-900 group-hover:text-volt-300 group-hover:ring-navy-900'
    "
  >
    <component :is="icon" class="size-5.5" :stroke-width="1.8" aria-hidden="true" />
  </span>
</template>
