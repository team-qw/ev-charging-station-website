<script setup>
import { computed, ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import CheckList from '@/components/ui/CheckList.vue'
import { partners, partnerships } from '@/data/content'
import { useEnquiryTopic } from '@/composables/useEnquiryTopic'

const { enquireAbout } = useEnquiryTopic()
const activeIndex = ref(0)
const active = computed(() => partnerships[activeIndex.value])
const tabs = ref([])

function onKeydown(e) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  if (!step) return
  e.preventDefault()
  activeIndex.value = (activeIndex.value + step + partnerships.length) % partnerships.length
  tabs.value[activeIndex.value]?.focus()
}
</script>

<template>
  <section id="partnerships" class="section-y overflow-hidden">
    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Business Partnerships"
        title="Electrify your business"
        accent="with Ampora"
        description="End-to-end charging programmes for organisations of every size, from the first site survey to daily operations."
      />

      <div v-reveal class="mt-10 flex justify-center">
        <div role="tablist" aria-label="Partnership types" class="grid w-full grid-cols-3 gap-1 rounded-3xl bg-mist p-1.5 ring-1 ring-line sm:inline-flex sm:w-auto sm:rounded-full" @keydown="onKeydown">
          <button
            v-for="(item, i) in partnerships"
            :id="`tab-${item.id}`"
            :key="item.id"
            ref="tabs"
            type="button"
            role="tab"
            :aria-selected="i === activeIndex"
            aria-controls="partnership-panel"
            :tabindex="i === activeIndex ? 0 : -1"
            class="flex flex-col items-center justify-center gap-1.5 rounded-[1.1rem] px-2 py-3 text-xs font-semibold transition-all duration-300 sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:text-sm"
            :class="i === activeIndex ? 'bg-navy-900 text-white shadow-soft' : 'text-navy-700 hover:text-volt-700'"
            @click="activeIndex = i"
          >
            <component :is="item.icon" class="size-4.5 shrink-0" :class="i === activeIndex && 'text-volt-400'" aria-hidden="true" />
            {{ item.label }}
          </button>
        </div>
      </div>

      <div id="partnership-panel" v-reveal="100" role="tabpanel" :aria-labelledby="`tab-${active.id}`" class="mt-10">
        <Transition name="fade" mode="out-in">
          <div :key="active.id" class="grid items-center gap-10 rounded-[2rem] border border-line bg-linear-to-br from-white to-volt-50/60 p-3 sm:p-4 lg:grid-cols-2 lg:gap-14">
            <div class="relative aspect-4/3 self-stretch overflow-hidden rounded-3xl bg-mist sm:aspect-16/10 lg:aspect-auto lg:min-h-96">
              <img :src="active.image" :alt="active.alt" width="1200" height="900" loading="lazy" class="absolute inset-0 size-full object-cover" />
            </div>
            <div class="px-3 pb-6 sm:px-6 sm:pb-8 lg:py-8 lg:pr-10 lg:pl-0">
              <h3 class="text-2xl leading-snug font-semibold text-navy-900 sm:text-3xl">{{ active.title }}</h3>
              <p class="mt-4 leading-relaxed text-muted">{{ active.text }}</p>
              <CheckList :items="active.points" class="mt-7" />
              <div class="mt-8 flex flex-col gap-6 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p class="max-w-44">
                  <span class="text-gradient block font-display text-3xl font-semibold tracking-tight">{{ active.metric.value }}</span>
                  <span class="mt-1 block text-sm text-muted">{{ active.metric.label }}</span>
                </p>
                <BaseButton variant="dark" arrow @click="enquireAbout(active.topic)">Talk to our team</BaseButton>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <div v-reveal class="mt-16">
      <p class="text-center text-sm font-medium text-muted">Trusted by 300+ businesses across India</p>
      <div class="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <ul class="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <li
            v-for="(name, i) in [...partners, ...partners]"
            :key="i"
            :aria-hidden="i >= partners.length"
            class="px-8 font-display text-lg font-semibold whitespace-nowrap text-slate-400 transition-colors hover:text-navy-900 sm:px-12 sm:text-xl"
          >
            {{ name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
