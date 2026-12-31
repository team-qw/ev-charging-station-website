<script setup>
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({
  benefit: { type: Object, required: true },
  image: String,
})
</script>

<template>
  <article
    class="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-lift sm:p-8"
    :class="benefit.featured ? 'min-h-96 justify-end bg-navy-900' : 'border border-line bg-white hover:border-volt-200'"
  >
    <template v-if="benefit.featured">
      <img
        :src="image"
        alt=""
        loading="lazy"
        class="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-premium group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-linear-to-t from-navy-950 from-25% via-navy-950/60 to-transparent" />
    </template>

    <div class="relative flex h-full flex-col" :class="benefit.featured && 'justify-end'">
      <IconBadge :icon="benefit.icon" :dark="benefit.featured" />
      <h3 class="mt-6 font-semibold" :class="benefit.featured ? 'text-2xl text-white sm:text-3xl' : 'text-lg text-navy-900'">
        {{ benefit.title }}
      </h3>
      <p class="mt-3 max-w-md pb-6 text-[15px] leading-relaxed" :class="benefit.featured ? 'text-slate-300 sm:text-lg' : 'text-muted'">
        {{ benefit.text }}
      </p>
      <p
        class="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t pt-5"
        :class="benefit.featured ? 'border-white/15' : 'mt-auto border-line'"
      >
        <span class="font-display font-semibold tracking-tight" :class="benefit.featured ? 'text-gradient-light text-4xl sm:text-5xl' : 'text-2xl text-navy-900'">
          {{ benefit.stat }}
        </span>
        <span class="text-sm" :class="benefit.featured ? 'text-slate-300' : 'text-muted'">{{ benefit.statLabel }}</span>
      </p>
    </div>
  </article>
</template>
