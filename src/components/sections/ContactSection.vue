<script setup>
import { ArrowUpRight, Clock, Headset, Mail, MapPin, Phone } from '@lucide/vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import EnquiryForm from '@/components/contact/EnquiryForm.vue'
import { contact } from '@/data/site'

const channels = [
  { icon: Headset, label: '24/7 driver support', value: contact.support, href: contact.supportHref },
  { icon: Phone, label: 'Sales and partnerships', value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: 'Email us', value: contact.email, href: `mailto:${contact.email}` },
]
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address.slice(1).join(', '))}`
</script>

<template>
  <section id="contact" class="section-y bg-linear-to-b from-mist to-white">
    <div class="container-x">
      <SectionHeading
        eyebrow="Contact Us"
        title="Let's power your"
        accent="next move"
        description="Whether you drive one EV or manage a thousand, our team is ready to help."
      />

      <div class="mt-12 grid gap-6 lg:grid-cols-12">
        <div v-reveal class="relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-navy-900 p-7 sm:p-10 lg:col-span-5">
          <div class="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
          <div class="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-volt-500/20 blur-3xl" />

          <h3 class="text-xl font-semibold text-white">Contact information</h3>
          <ul class="mt-7 space-y-6">
            <li v-for="c in channels" :key="c.label">
              <a :href="c.href" class="group flex items-center gap-4">
                <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/8 text-volt-300 ring-1 ring-white/10 transition group-hover:bg-volt-400 group-hover:text-navy-950">
                  <component :is="c.icon" class="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span class="block text-sm text-slate-400">{{ c.label }}</span>
                  <span class="block font-semibold text-white transition group-hover:text-volt-300">{{ c.value }}</span>
                </span>
              </a>
            </li>
          </ul>

          <div class="mt-auto pt-10">
            <div class="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
              <a :href="mapHref" target="_blank" rel="noopener noreferrer" class="group relative block h-32 overflow-hidden bg-navy-800" aria-label="Open our head office location in Google Maps">
                <svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice" class="size-full transition-transform duration-700 ease-premium group-hover:scale-110" aria-hidden="true">
                  <g class="stroke-white/8" stroke-width="3" fill="none">
                    <path d="M0 30h400M0 95h400M60 0v130M140 0v130M270 0v130M340 0v130" />
                  </g>
                  <rect x="70" y="40" width="60" height="45" rx="8" class="fill-volt-500/20" />
                  <path d="M-10 120 420 20M180 -10l50 150" class="stroke-navy-600" stroke-width="10" fill="none" />
                </svg>
                <span class="absolute top-1/2 left-1/2 -translate-1/2">
                  <span class="absolute inset-0 animate-pulse-ring rounded-full bg-volt-400" />
                  <span class="relative grid size-10 place-items-center rounded-full bg-volt-400 text-navy-950"><MapPin class="size-5" /></span>
                </span>
                <ArrowUpRight class="absolute top-3 right-3 size-5 text-white/70 transition group-hover:text-volt-300" />
              </a>
              <div class="p-5">
                <p class="font-semibold text-white">Head office</p>
                <address class="mt-1.5 text-sm leading-relaxed text-slate-300 not-italic">{{ contact.address.join(', ') }}</address>
                <p class="mt-3 flex items-center gap-2 text-sm text-slate-400"><Clock class="size-4 text-volt-400" aria-hidden="true" />{{ contact.hours }}</p>
              </div>
            </div>
          </div>
        </div>

        <div v-reveal="120" class="rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-10 lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  </section>
</template>
