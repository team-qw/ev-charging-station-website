<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
import CheckList from '@/components/ui/CheckList.vue'

defineProps({ solution: { type: Object, required: true } })
defineEmits(['enquire'])
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden md:max-lg:flex-row rounded-[1.75rem] border transition-all duration-500 ease-premium hover:-translate-y-2 hover:shadow-lift"
    :class="solution.featured ? 'border-navy-800 bg-navy-900 text-white shadow-lift' : 'border-line bg-white shadow-soft'"
  >
    <div class="relative m-2.5 mb-0 aspect-16/10 shrink-0 overflow-hidden md:max-lg:mr-0 md:max-lg:mb-2.5 md:max-lg:aspect-auto md:max-lg:w-2/5 rounded-[1.25rem] bg-navy-800">
      <img
        :src="solution.image"
        :alt="solution.alt"
        width="1000"
        height="625"
        loading="lazy"
        :style="{ objectPosition: solution.focus }"
        class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-linear-to-t from-navy-950/80 via-transparent to-transparent" />
      <span
        class="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold"
        :class="solution.featured ? 'bg-volt-400 text-navy-950' : 'bg-white/90 text-navy-900 backdrop-blur'"
      >
        {{ solution.tier }}
      </span>
      <p class="absolute bottom-4 left-5 flex items-center gap-2 font-display text-2xl font-semibold text-white md:text-xl xl:text-2xl">
        <component :is="solution.icon" class="size-5 text-volt-400" aria-hidden="true" />
        {{ solution.powerLabel }}
      </p>
    </div>

    <div class="flex min-w-0 flex-1 flex-col p-5 sm:p-7 lg:p-6 xl:p-7">
      <h3 class="text-xl font-semibold" :class="solution.featured ? 'text-white' : 'text-navy-900'">{{ solution.name }}</h3>
      <p class="mt-3 text-[15px] leading-relaxed" :class="solution.featured ? 'text-slate-300' : 'text-muted'">
        {{ solution.description }}
      </p>

      <dl
        class="my-6 grid grid-cols-[repeat(3,auto)] justify-between gap-2 rounded-2xl px-3.5 py-4 sm:px-4 lg:px-3 xl:px-4"
        :class="solution.featured ? 'bg-white/5' : 'bg-mist'"
      >
        <div v-for="spec in solution.specs" :key="spec.label" class="flex flex-col-reverse justify-end">
          <dt class="mt-1 text-xs" :class="solution.featured ? 'text-slate-400' : 'text-muted'">{{ spec.label }}</dt>
          <dd class="font-display text-[13px] font-semibold whitespace-nowrap sm:text-sm lg:text-[13px] xl:text-sm">{{ spec.value }}</dd>
        </div>
      </dl>

      <CheckList :items="solution.features" :dark="solution.featured" class="mb-8" />

      <BaseButton
        class="mt-auto"
        block
        arrow
        :variant="solution.featured ? 'primary' : 'outline'"
        :aria-label="`Enquire about ${solution.name}`"
        @click="$emit('enquire', solution.name)"
      >
        Enquire now
      </BaseButton>
    </div>
  </article>
</template>
