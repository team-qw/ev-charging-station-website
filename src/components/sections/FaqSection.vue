<script setup>
import { ref } from 'vue'
import { Headset } from '@lucide/vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import AccordionItem from '@/components/ui/AccordionItem.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import { faqs } from '@/data/content'
import { contact } from '@/data/site'

const openIndex = ref(0)
const toggle = (i) => (openIndex.value = openIndex.value === i ? -1 : i)
</script>

<template>
  <section id="faq" class="section-y">
    <div class="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-28">
          <SectionHeading eyebrow="FAQ" title="Questions," accent="answered" description="Everything you need to know before your first charge with Ampora." />
          <div v-reveal="100" class="mt-10 hidden rounded-[1.75rem] bg-navy-900 p-8 lg:block">
            <IconBadge :icon="Headset" dark />
            <h3 class="mt-5 text-lg font-semibold text-white">Still have a question?</h3>
            <p class="mt-2 text-[15px] text-slate-300">Our support team is available 24 hours a day, 7 days a week.</p>
            <BaseButton :href="contact.supportHref" class="mt-6">Call {{ contact.support }}</BaseButton>
          </div>
        </div>
      </div>
      <div class="space-y-3 lg:col-span-7">
        <div v-for="(faq, i) in faqs" :key="faq.q" v-reveal="i * 60">
          <AccordionItem :title="faq.q" :open="openIndex === i" @toggle="toggle(i)">{{ faq.a }}</AccordionItem>
        </div>
      </div>
    </div>
  </section>
</template>
