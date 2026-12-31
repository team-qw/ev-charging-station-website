<script setup>
import { Check } from '@lucide/vue'

defineProps({
  items: { type: Array, required: true },
  dark: Boolean,
})
</script>

<template>
  <ul class="space-y-3">
    <li
      v-for="item in items"
      :key="item"
      class="flex items-start gap-3 text-[15px] leading-6"
      :class="dark ? 'text-slate-200' : 'text-ink/85'"
    >
      <span
        class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
        :class="dark ? 'bg-volt-400/15 text-volt-300' : 'bg-volt-100 text-volt-700'"
      >
        <Check class="size-3" :stroke-width="3" aria-hidden="true" />
      </span>
      {{ item }}
    </li>
  </ul>
</template>
