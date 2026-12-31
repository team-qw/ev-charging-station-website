<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import AnimatedCounter from '@/components/ui/AnimatedCounter.vue'
import { about } from '@/data/content'
import { brand } from '@/data/site'
import aboutImage from '@/assets/images/about.webp'
import detailImage from '@/assets/images/about2.webp'
</script>

<template>
  <section id="about" class="section-y">
    <div class="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <div v-reveal class="relative pb-16 sm:pr-12 sm:pb-20">
        <img
          :src="aboutImage"
          alt="Driver connecting a charging cable to an electric car"
          width="1200"
          height="797"
          loading="lazy"
          class="aspect-4/5 w-full rounded-[2rem] object-cover object-[55%_50%] sm:aspect-16/10 lg:aspect-4/5"
        />
        <div class="absolute top-5 left-5 rounded-2xl bg-navy-900/80 px-5 py-4 text-white backdrop-blur-md">
          <p class="text-xs tracking-widest text-volt-300 uppercase">Since</p>
          <p class="font-display text-3xl font-semibold">{{ brand.founded }}</p>
        </div>
        <img
          :src="detailImage"
          alt="Close-up of a charging plug connected to an electric car"
          width="900"
          height="600"
          loading="lazy"
          class="absolute right-3 bottom-0 aspect-square w-2/5 rounded-[1.75rem] border-[6px] border-white object-cover object-[75%_50%] shadow-lift sm:right-0"
        />
      </div>

      <div>
        <SectionHeading eyebrow="About Us" title="Building the backbone of" accent="electric mobility" :description="about.intro" />
        <p v-reveal="80" class="mt-4 leading-relaxed text-muted">{{ about.detail }}</p>

        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <article
            v-for="(pillar, i) in about.pillars"
            :key="pillar.title"
            v-reveal="120 + i * 80"
            class="group rounded-3xl border border-line bg-white p-6 transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-volt-200 hover:shadow-soft"
          >
            <IconBadge :icon="pillar.icon" />
            <h3 class="mt-5 text-lg font-semibold text-navy-900">{{ pillar.title }}</h3>
            <p class="mt-2 text-[15px] leading-relaxed text-muted">{{ pillar.text }}</p>
          </article>
        </div>

        <dl v-reveal="200" class="mt-10 grid grid-cols-3 divide-x divide-line border-t border-line pt-8">
          <div v-for="stat in about.stats" :key="stat.label" class="flex flex-col-reverse justify-end px-3 first:pl-0 sm:px-6">
            <dt class="mt-1.5 text-xs text-muted sm:text-sm">{{ stat.label }}</dt>
            <dd class="font-display text-2xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              <AnimatedCounter :value="stat.value" :suffix="stat.suffix" />
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
