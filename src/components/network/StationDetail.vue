<script setup>
import { Navigation } from '@lucide/vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { chargerTypes, networkCity } from '@/data/stations'

defineProps({ station: { type: Object, required: true } })

const directions = (s) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.address}, ${networkCity} ${s.pincode}`)}`
</script>

<template>
  <div class="flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
    <div class="min-w-0">
      <p class="text-xs font-bold tracking-wider text-volt-700 uppercase">
        {{ chargerTypes[station.type].long }} · Open 24 hours
      </p>
      <h3 class="mt-1.5 text-lg font-semibold text-navy-900">{{ station.name }}</h3>
      <p class="mt-1 text-sm text-muted">{{ station.address }}, {{ networkCity }} {{ station.pincode }}</p>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li class="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">{{ station.power }} kW</li>
        <li class="rounded-full bg-volt-50 px-3 py-1 text-xs font-semibold text-volt-800">₹{{ station.price }}/kWh</li>
        <li v-for="a in station.amenities" :key="a" class="rounded-full bg-mist px-3 py-1 text-xs font-medium text-navy-700">{{ a }}</li>
      </ul>
    </div>
    <BaseButton :href="directions(station)" target="_blank" rel="noopener noreferrer" variant="dark" :icon="Navigation">
      Get directions
    </BaseButton>
  </div>
</template>
