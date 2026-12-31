<script setup>
import { computed } from 'vue'
import { CarFront, Quote, Star } from '@lucide/vue'

const props = defineProps({ review: { type: Object, required: true } })
const initials = computed(() => props.review.name.split(' ').map((n) => n[0]).join(''))
</script>

<template>
  <figure
    class="flex h-full flex-col rounded-[1.75rem] border p-7 transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-soft sm:p-8"
    :class="review.featured ? 'border-navy-800 bg-linear-to-br from-navy-800 to-navy-950' : 'border-line bg-white'"
  >
    <div class="flex items-center justify-between">
      <div class="flex gap-1" role="img" :aria-label="`${review.rating} out of 5 stars`">
        <Star v-for="n in 5" :key="n" class="size-4" :class="n <= review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'" />
      </div>
      <Quote class="size-8" :class="review.featured ? 'text-volt-400/60' : 'text-volt-200'" aria-hidden="true" />
    </div>
    <blockquote class="mt-6 flex-1 leading-relaxed" :class="review.featured ? 'text-slate-100' : 'text-ink/85'">
      “{{ review.quote }}”
    </blockquote>
    <figcaption class="mt-8 flex items-center gap-4 border-t pt-6" :class="review.featured ? 'border-white/10' : 'border-line'">
      <span
        class="grid size-12 shrink-0 place-items-center rounded-full font-display text-sm font-semibold"
        :class="review.featured ? 'bg-volt-400 text-navy-950' : 'bg-linear-to-br from-volt-100 to-sky-100 text-navy-800'"
        aria-hidden="true"
      >
        {{ initials }}
      </span>
      <span class="min-w-0">
        <span class="block font-semibold" :class="review.featured ? 'text-white' : 'text-navy-900'">{{ review.name }}</span>
        <span class="block text-sm" :class="review.featured ? 'text-slate-300' : 'text-muted'">{{ review.role }}</span>
        <span class="mt-1 flex items-center gap-1.5 text-xs font-semibold" :class="review.featured ? 'text-volt-300' : 'text-volt-700'">
          <CarFront class="size-3.5" aria-hidden="true" />{{ review.vehicle }}
        </span>
      </span>
    </figcaption>
  </figure>
</template>
