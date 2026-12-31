<script setup>
import { nextTick, reactive, ref, watch } from 'vue'
import { ChevronDown, CircleCheck } from '@lucide/vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import FormField from '@/components/ui/FormField.vue'
import { enquiryTopics } from '@/data/content'
import { useEnquiryTopic } from '@/composables/useEnquiryTopic'
import { submitEnquiry } from '@/services/enquiryService'
import { isEmail, isPhone } from '@/utils/validation'

const { topic } = useEnquiryTopic()
const blank = { name: '', email: '', phone: '', company: '', message: '' }
const form = reactive({ ...blank })
const errors = reactive({})
const formEl = ref(null)
const loading = ref(false)
const submitted = ref(null)

const rules = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
  email: (v) => (isEmail(v) ? '' : 'Please enter a valid email address.'),
  phone: (v) => (!v.trim() || isPhone(v) ? '' : 'Please enter a valid phone number.'),
  message: (v) => (v.trim().length < 10 ? 'Please tell us a little more (at least 10 characters).' : ''),
}

// Clear an error as soon as the user fixes it.
watch(form, () => {
  for (const key in rules) if (errors[key]) errors[key] = rules[key](form[key])
})
watch(topic, () => (submitted.value = null))

async function submit() {
  for (const key in rules) errors[key] = rules[key](form[key])
  if (Object.values(errors).some(Boolean)) {
    await nextTick()
    formEl.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  loading.value = true
  submitted.value = await submitEnquiry({ ...form, topic: topic.value })
  loading.value = false
  Object.assign(form, blank)
}
</script>

<template>
  <Transition name="fade" mode="out-in">
    <div v-if="submitted" role="status" class="flex min-h-[28rem] flex-col items-center justify-center text-center">
      <span class="grid size-20 place-items-center rounded-full bg-volt-100 text-volt-600 ring-8 ring-volt-50">
        <CircleCheck class="size-10" :stroke-width="1.6" aria-hidden="true" />
      </span>
      <h3 class="mt-8 text-2xl font-semibold text-navy-900">Thank you, {{ submitted.name.trim().split(' ')[0] }}!</h3>
      <p class="mt-3 max-w-sm leading-relaxed text-muted">
        We have received your enquiry and will reply to <strong class="text-navy-900">{{ submitted.email }}</strong> within one working day.
      </p>
      <p class="mt-4 rounded-full bg-mist px-4 py-1.5 text-sm font-medium text-navy-700">Reference {{ submitted.id }}</p>
      <BaseButton variant="outline" class="mt-8" @click="submitted = null">Send another enquiry</BaseButton>
    </div>

    <form v-else ref="formEl" novalidate class="grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
      <div class="sm:col-span-2">
        <h3 class="text-2xl font-semibold text-navy-900">Send us an enquiry</h3>
        <p class="mt-2 text-[15px] text-muted">We usually respond within one working day.</p>
      </div>

      <FormField v-slot="f" label="Full name" :error="errors.name">
        <input :id="f.id" v-model="form.name" autocomplete="name" placeholder="Aarav Sharma" class="field" :aria-invalid="f.invalid" :aria-describedby="f.describedby" required />
      </FormField>
      <FormField v-slot="f" label="Email address" :error="errors.email">
        <input :id="f.id" v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" class="field" :aria-invalid="f.invalid" :aria-describedby="f.describedby" required />
      </FormField>
      <FormField v-slot="f" label="Phone number" optional :error="errors.phone">
        <input :id="f.id" v-model="form.phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210" class="field" :aria-invalid="f.invalid" :aria-describedby="f.describedby" />
      </FormField>
      <FormField v-slot="f" label="Company" optional>
        <input :id="f.id" v-model="form.company" autocomplete="organization" placeholder="Your company" class="field" />
      </FormField>
      <FormField v-slot="f" label="What can we help with?" class="sm:col-span-2">
        <div class="relative">
          <select :id="f.id" v-model="topic" class="field appearance-none pr-11">
            <option v-for="t in enquiryTopics" :key="t">{{ t }}</option>
          </select>
          <ChevronDown class="pointer-events-none absolute top-1/2 right-4 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
        </div>
      </FormField>
      <FormField v-slot="f" label="Message" :error="errors.message" class="sm:col-span-2">
        <textarea :id="f.id" v-model="form.message" rows="4" placeholder="Tell us about your charging needs" class="field resize-y" :aria-invalid="f.invalid" :aria-describedby="f.describedby" required />
      </FormField>
      <div class="sm:col-span-2">
        <BaseButton type="submit" size="lg" block arrow :loading="loading">
          {{ loading ? 'Sending…' : 'Submit enquiry' }}
        </BaseButton>
      </div>
    </form>
  </Transition>
</template>
