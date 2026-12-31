<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import TestimonialCard from '@/components/cards/TestimonialCard.vue'
import { testimonials } from '@/data/content'

const track = ref(null)
const atStart = ref(true)
const atEnd = ref(false)
let observer

function update() {
  const el = track.value
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
}

function move(direction) {
  const el = track.value
  const [first, second] = el.children
  el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: 'smooth' })
}

onMounted(() => {
  observer = new ResizeObserver(update)
  observer.observe(track.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="testimonials" class="section-y bg-mist">
    <div class="container-x">
      <div class="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by drivers and"
          accent="partners alike"
          description="Rated 4.8 out of 5 by more than 60,000 customers."
        />
        <div class="flex gap-3">
          <button
            v-for="dir in [-1, 1]"
            :key="dir"
            type="button"
            :aria-label="dir < 0 ? 'Previous reviews' : 'Next reviews'"
            :disabled="dir < 0 ? atStart : atEnd"
            class="grid size-12 place-items-center rounded-full border border-navy-900/15 bg-white text-navy-900 transition-all duration-300 hover:border-navy-900 hover:bg-navy-900 hover:text-white disabled:pointer-events-none disabled:opacity-35"
            @click="move(dir)"
          >
            <component :is="dir < 0 ? ArrowLeft : ArrowRight" class="size-5" />
          </button>
        </div>
      </div>

      <div v-reveal="100" class="mt-10">
        <ul
          ref="track"
          tabindex="0"
          aria-label="Customer reviews"
          class="no-scrollbar -mx-2 flex snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto px-2 pt-2 pb-8"
          @scroll.passive="update"
        >
          <li
            v-for="review in testimonials"
            :key="review.name"
            class="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <TestimonialCard :review="review" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
