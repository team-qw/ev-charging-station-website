<script setup>
import { Leaf, MapPin } from '@lucide/vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ChargeStatusCard from '@/components/cards/ChargeStatusCard.vue'
import { heroHighlights } from '@/data/content'
import heroImage from '@/assets/images/hero.webp'
</script>

<template>
  <section id="home" class="relative isolate overflow-hidden pt-28 pb-12 sm:pt-32 lg:pt-32 lg:pb-16">
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />
      <div class="absolute -top-40 right-0 size-[38rem] rounded-full bg-volt-200/50 blur-[120px]" />
      <div class="absolute inset-0 bg-[radial-gradient(40rem_30rem_at_0%_60%,rgb(224_242_254/0.8),transparent)]" />
    </div>

    <div class="container-x grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-6">
      <div>
        <p class="inline-flex animate-rise items-center gap-2 rounded-full border border-volt-200 bg-white/80 py-1.5 pr-4 pl-1.5 text-xs font-semibold text-navy-800 shadow-soft sm:text-sm">
          <span class="grid size-6 place-items-center rounded-full bg-volt-100 text-volt-700">
            <Leaf class="size-3.5" aria-hidden="true" />
          </span>
          100% renewable-powered charging
        </p>
        <h1 class="mt-7 animate-rise text-[2.6rem] leading-[1.08] font-semibold tracking-[-0.035em] text-navy-900 [animation-delay:100ms] sm:text-6xl lg:text-[2.9rem] xl:text-[3.6rem]">
          <span class="block">Power Your Journey.</span>
          <span class="text-gradient block pb-2">Charge the Future.</span>
        </h1>
        <div class="animate-rise [animation-delay:220ms]">
          <p class="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Fast, dependable EV charging in 85 cities and along the highways between them. Find a station, plug in and get back on the road in minutes.
          </p>
          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <BaseButton href="#network" size="lg" :icon="MapPin">Find a Station</BaseButton>
            <BaseButton href="#solutions" size="lg" variant="outline" arrow>Explore Solutions</BaseButton>
          </div>
        </div>

        <dl class="mt-12 grid max-w-lg animate-rise grid-cols-3 divide-x divide-line border-t border-line pt-8 [animation-delay:320ms]">
          <div v-for="item in heroHighlights" :key="item.label" class="flex flex-col-reverse justify-end px-3 first:pl-0 sm:px-6">
            <dt class="mt-1.5 text-xs text-muted sm:text-sm">{{ item.label }}</dt>
            <dd class="font-display text-lg font-semibold tracking-tight whitespace-nowrap min-[360px]:text-xl text-navy-900 sm:text-3xl">{{ item.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="relative animate-rise [animation-delay:250ms] lg:pl-8">
        <div class="relative overflow-hidden rounded-[2rem] rounded-tr-[5rem] bg-navy-900 shadow-lift sm:rounded-tr-[8rem] lg:rounded-[2.5rem] lg:rounded-tr-[9rem]">
          <img
            :src="heroImage"
            alt="Electric cars parked at a solar-powered EV charging station"
            width="1400"
            height="1050"
            fetchpriority="high"
            class="aspect-4/3 w-full object-cover object-[58%_50%] lg:aspect-auto lg:h-[36rem]"
          />
          <div class="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-navy-950/10" />
          <a
            href="#network"
            class="group absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-950/55 p-3.5 pr-5 text-white backdrop-blur-xl transition hover:bg-navy-950/75 sm:left-auto sm:right-6 sm:bottom-6"
          >
            <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-volt-400 text-navy-950">
              <MapPin class="size-5" aria-hidden="true" />
            </span>
            <span>
              <span class="block text-sm font-semibold">MG Road Metro Hub · 0.8 km</span>
              <span class="block text-xs text-volt-300">2 bays free right now</span>
            </span>
          </a>
        </div>

        <div class="absolute top-[40%] -left-2 hidden md:block lg:-left-4">
          <div class="animate-float"><ChargeStatusCard /></div>
        </div>
      </div>
    </div>
  </section>
</template>
