<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BenefitCard from '@/components/cards/BenefitCard.vue'
import { benefits } from '@/data/content'
import image from '@/assets/images/plug.webp'
</script>

<template>
  <section id="why-us" class="section-y">
    <div class="container-x">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Charging you can"
        accent="count on"
        description="We own and operate our network end to end, so the experience is consistent at every station."
      />
      <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(benefit, i) in benefits"
          :key="benefit.title"
          v-reveal="i * 90"
          :class="benefit.featured && 'sm:col-span-2 lg:col-span-1 lg:row-span-2'"
        >
          <BenefitCard :benefit="benefit" :image="image" />
        </div>
      </div>
    </div>
  </section>
</template>
