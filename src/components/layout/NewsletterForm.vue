<script setup>
import { ref } from 'vue'
import { CircleCheck, Send } from '@lucide/vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { subscribeToNewsletter } from '@/services/enquiryService'
import { isEmail } from '@/utils/validation'

const email = ref('')
const error = ref('')
const loading = ref(false)
const done = ref(false)

async function submit() {
  if (!isEmail(email.value)) {
    error.value = 'Please enter a valid email address.'
    return
  }
  error.value = ''
  loading.value = true
  await subscribeToNewsletter(email.value.trim())
  loading.value = false
  done.value = true
}
</script>

<template>
  <Transition name="fade" mode="out-in">
    <p v-if="done" role="status" class="flex items-center gap-3 rounded-2xl border border-volt-400/30 bg-volt-400/10 p-4 text-sm text-volt-100">
      <CircleCheck class="size-5 shrink-0 text-volt-400" aria-hidden="true" />
      You're subscribed. Watch your inbox for new stations and offers.
    </p>
    <form v-else novalidate @submit.prevent="submit">
      <label for="newsletter-email" class="sr-only">Email address</label>
      <div class="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          v-model="email"
          type="email"
          autocomplete="email"
          placeholder="Your email address"
          :aria-invalid="Boolean(error)"
          :aria-describedby="error ? 'newsletter-error' : undefined"
          class="h-12 min-w-0 sm:flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-[15px] text-white transition placeholder:text-slate-400 focus:border-volt-400 focus:ring-4 focus:ring-volt-400/15 focus:outline-none"
          @input="error = ''"
        />
        <BaseButton type="submit" :icon="Send" :loading="loading">Subscribe</BaseButton>
      </div>
      <p v-if="error" id="newsletter-error" role="alert" class="mt-2 pl-5 text-sm text-rose-300">{{ error }}</p>
    </form>
  </Transition>
</template>
