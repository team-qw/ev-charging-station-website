<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { steps } from '@/data/content'
</script>

<template>
  <section id="how-it-works" class="section-y relative overflow-hidden bg-navy-900">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div class="absolute -top-40 left-1/4 h-96 w-[36rem] rounded-full bg-volt-500/15 blur-[120px]" />
      <div class="absolute -right-20 -bottom-40 size-96 rounded-full bg-sky-500/10 blur-[120px]" />
    </div>

    <div class="container-x relative">
      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          dark
          eyebrow="How It Works"
          title="From low battery to"
          accent="open road"
          description="Four simple steps. No membership needed and no learning curve."
        />
        <div v-reveal="100"><BaseButton href="#network" variant="glass" arrow>Find your nearest charger</BaseButton></div>
      </div>

      <div class="relative mt-16">
        <svg class="absolute top-8 left-8 hidden h-1 w-[75%] lg:block" preserveAspectRatio="none" viewBox="0 0 1000 4" aria-hidden="true">
          <line x1="0" y1="2" x2="1000" y2="2" class="stroke-white/10" stroke-width="2" />
          <line x1="0" y1="2" x2="1000" y2="2" class="animate-flow stroke-volt-400/70" stroke-width="2" stroke-dasharray="8 16" />
        </svg>

        <ol class="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <li v-for="(step, i) in steps" :key="step.title" v-reveal="i * 120" class="group relative pl-20 sm:pl-0">
            <span v-if="i < steps.length - 1" class="absolute top-16 -bottom-10 left-7 w-px bg-linear-to-b from-volt-400/60 to-white/10 sm:hidden" aria-hidden="true" />
            <span class="absolute top-0 left-0 grid size-14 place-items-center rounded-2xl border border-volt-400/30 bg-navy-800 text-volt-300 transition-all duration-300 ease-premium group-hover:-translate-y-1 group-hover:bg-volt-400 group-hover:text-navy-950 group-hover:shadow-glow sm:relative sm:size-16">
              <component :is="step.icon" class="size-6" :stroke-width="1.7" aria-hidden="true" />
            </span>
            <p class="font-display text-sm font-medium text-volt-400 sm:mt-8">Step 0{{ i + 1 }}</p>
            <h3 class="mt-2 text-xl font-semibold text-white">{{ step.title }}</h3>
            <p class="mt-3 text-[15px] leading-relaxed text-slate-300">{{ step.text }}</p>
            <p class="mt-4 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
              {{ step.meta }}
            </p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
