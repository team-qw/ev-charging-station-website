<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ChevronRight, MapPin, Menu, X } from '@lucide/vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { navLinks } from '@/data/site'
import { useScrollSpy } from '@/composables/useScrollSpy'

const { active, scrolled } = useScrollSpy(navLinks.map((link) => link.id))
const open = ref(false)
const close = () => (open.value = false)

const onKey = (e) => e.key === 'Escape' && close()
const onResize = () => window.innerWidth >= 1024 && close()

watch(open, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.body.style.overflow = ''
})

function navigate(id) {
  close()
  document.body.style.overflow = ''
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView()
    history.replaceState(null, '', `#${id}`)
  })
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
    :class="
      open
        ? 'border-line bg-white'
        : scrolled
          ? 'border-line/80 bg-white/85 shadow-[0_8px_30px_-20px_rgb(8_23_43/0.35)] backdrop-blur-xl'
          : 'border-transparent bg-white/0'
    "
  >
    <nav class="container-x flex h-18 items-center justify-between gap-6" aria-label="Main">
      <div @click="close"><BrandLogo /></div>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            :aria-current="active === link.id ? 'location' : undefined"
            class="relative rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors xl:px-4"
            :class="active === link.id ? 'bg-volt-50 text-volt-800' : 'text-navy-700 hover:text-volt-700'"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <div class="hidden sm:block">
          <BaseButton href="#network" variant="dark" size="sm" :icon="MapPin" @click="close">
            Find a Charging Station
          </BaseButton>
        </div>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full text-navy-900 transition hover:bg-mist lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <X v-if="open" class="size-6" />
          <Menu v-else class="size-6" />
        </button>
      </div>
    </nav>

    <Transition name="fade">
      <div
        v-if="open"
        id="mobile-menu"
        class="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <div class="container-x py-6">
          <ul class="divide-y divide-line">
            <li v-for="(link, i) in navLinks" :key="link.id" class="animate-rise" :style="{ animationDelay: `${i * 50}ms` }">
              <a
                :href="`#${link.id}`"
                class="flex items-center justify-between py-4 font-display text-xl font-medium"
                :class="active === link.id ? 'text-volt-700' : 'text-navy-900'"
                @click.prevent="navigate(link.id)"
              >
                {{ link.label }}
                <ChevronRight class="size-5 opacity-40" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <BaseButton href="#network" size="lg" block :icon="MapPin" class="mt-8" @click.prevent="navigate('network')">
            Find a Charging Station
          </BaseButton>
        </div>
      </div>
    </Transition>
  </header>
</template>
