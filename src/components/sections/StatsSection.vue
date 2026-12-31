<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import AnimatedCounter from '@/components/ui/AnimatedCounter.vue'
import { stats } from '@/data/content'
import image from '@/assets/images/road.webp'
</script>

<template>
  <section id="stats" class="section-y relative isolate overflow-hidden bg-navy-950">
    <img :src="image" alt="" loading="lazy" class="absolute inset-0 -z-20 size-full object-cover opacity-40" />
    <div class="absolute inset-0 -z-10 bg-linear-to-b from-navy-950 via-navy-950/60 to-navy-950" />

    <div class="container-x">
      <SectionHeading dark align="center" eyebrow="By the Numbers" title="A network drivers" accent="trust every day" />
      <dl class="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 lg:grid-cols-4">
        <div v-for="stat in stats" :key="stat.label" class="group flex flex-col bg-navy-950/75 p-5 backdrop-blur-md transition-colors duration-500 hover:bg-navy-800/80 sm:p-10">
          <dt class="order-2 mt-3 text-sm font-semibold text-white sm:text-base">{{ stat.label }}</dt>
          <dd class="order-1 font-display text-[1.65rem] font-semibold tracking-tight text-volt-300 sm:text-5xl lg:text-4xl xl:text-5xl">
            <AnimatedCounter :value="stat.value" :decimals="stat.decimals" :suffix="stat.suffix" />
          </dd>
          <dd class="order-3 mt-1 text-xs text-slate-400 sm:text-sm">{{ stat.note }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
