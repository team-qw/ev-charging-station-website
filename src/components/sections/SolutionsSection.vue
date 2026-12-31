<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SolutionCard from '@/components/cards/SolutionCard.vue'
import { solutions } from '@/data/content'
import { useEnquiryTopic } from '@/composables/useEnquiryTopic'

const { enquireAbout } = useEnquiryTopic()
</script>

<template>
  <section id="solutions" class="section-y bg-linear-to-b from-mist to-white">
    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Charging Solutions"
        title="The right speed for"
        accent="every stop"
        description="From an unhurried top-up at the office to a rapid charge on the expressway, choose the charger that fits your day."
      />
      <div class="mx-auto mt-14 grid max-w-xl gap-6 md:max-w-none lg:grid-cols-3">
        <div v-for="(solution, i) in solutions" :key="solution.id" v-reveal="i * 120">
          <SolutionCard :solution="solution" @enquire="enquireAbout" />
        </div>
      </div>
      <p v-reveal class="mt-10 text-center text-sm text-muted">
        Charging times and range are indicative and vary with vehicle, battery condition and temperature.
      </p>
    </div>
  </section>
</template>
