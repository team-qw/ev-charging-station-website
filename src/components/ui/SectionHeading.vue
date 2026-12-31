<script setup>
defineProps({
  eyebrow: String,
  title: { type: String, required: true },
  accent: String,
  description: String,
  align: { type: String, default: 'left' },
  dark: Boolean,
})
</script>

<template>
  <div v-reveal class="max-w-2xl" :class="align === 'center' && 'mx-auto text-center'">
    <p
      v-if="eyebrow"
      class="mb-4 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase"
      :class="dark ? 'text-volt-300' : 'text-volt-700'"
    >
      <span class="h-px w-7 bg-current" aria-hidden="true" />
      {{ eyebrow }}
      <span v-if="align === 'center'" class="h-px w-7 bg-current" aria-hidden="true" />
    </p>
    <h2
      class="text-3xl leading-[1.15] font-semibold sm:text-4xl lg:text-[2.75rem]"
      :class="dark ? 'text-white' : 'text-navy-900'"
    >
      {{ title }}
      <span v-if="accent" :class="dark ? 'text-gradient-light' : 'text-gradient'">{{ accent }}</span>
    </h2>
    <p v-if="description" class="mt-5 text-base leading-relaxed sm:text-lg" :class="dark ? 'text-slate-300' : 'text-muted'">
      {{ description }}
    </p>
  </div>
</template>
