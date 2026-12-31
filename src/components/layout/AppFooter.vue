<script setup>
import { ArrowUp, Mail, MapPin, Phone } from '@lucide/vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import NewsletterForm from './NewsletterForm.vue'
import { brand, contact, footerLinks, socialLinks } from '@/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative overflow-hidden bg-navy-950 text-slate-400">
    <div class="pointer-events-none absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-volt-500/10 blur-3xl" />

    <div class="container-x relative">
      <div class="grid items-center gap-8 border-b border-white/10 py-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 class="text-2xl font-semibold text-white sm:text-3xl">Stay charged with our newsletter</h2>
          <p class="mt-3">New stations, member offers and EV tips, once a month.</p>
        </div>
        <NewsletterForm />
      </div>

      <div class="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr]">
        <div class="col-span-2 sm:col-span-3 lg:col-span-1">
          <BrandLogo light />
          <p class="mt-5 max-w-xs text-sm leading-relaxed">{{ brand.tagline }}</p>
          <ul class="mt-6 flex gap-2.5">
            <li v-for="social in socialLinks" :key="social.name">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${brand.name} on ${social.name}`"
                class="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-volt-400 hover:bg-volt-400 hover:text-navy-950"
              >
                <SocialIcon :name="social.icon" class="size-4.5" />
              </a>
            </li>
          </ul>
        </div>

        <nav v-for="group in footerLinks" :key="group.title" :aria-label="group.title">
          <h3 class="text-sm font-semibold text-white">{{ group.title }}</h3>
          <ul class="mt-5 space-y-3 text-sm">
            <li v-for="link in group.links" :key="link.label">
              <a :href="link.href" class="inline-block transition-all duration-300 hover:translate-x-1 hover:text-volt-300">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="col-span-2 sm:col-span-3 lg:col-span-1">
          <h3 class="text-sm font-semibold text-white">Get in touch</h3>
          <ul class="mt-5 space-y-4 text-sm">
            <li class="flex gap-3">
              <MapPin class="mt-0.5 size-4 shrink-0 text-volt-400" aria-hidden="true" />
              <address class="not-italic">
                <span v-for="line in contact.address" :key="line" class="block">{{ line }}</span>
              </address>
            </li>
            <li>
              <a :href="contact.phoneHref" class="flex gap-3 transition hover:text-volt-300">
                <Phone class="mt-0.5 size-4 shrink-0 text-volt-400" aria-hidden="true" />{{ contact.phone }}
              </a>
            </li>
            <li>
              <a :href="`mailto:${contact.email}`" class="flex gap-3 transition hover:text-volt-300">
                <Mail class="mt-0.5 size-4 shrink-0 text-volt-400" aria-hidden="true" />{{ contact.email }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm sm:flex-row">
        <p>© {{ year }} {{ brand.name }} Energy Pvt. Ltd. All rights reserved.</p>
        <a href="#home" class="group inline-flex items-center gap-2 transition hover:text-volt-300">
          Back to top
          <span class="grid size-8 place-items-center rounded-full border border-white/15 transition group-hover:border-volt-400">
            <ArrowUp class="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  </footer>
</template>
