<script setup>
import { useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  error: String,
  optional: Boolean,
})
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block text-sm font-semibold text-navy-900">
      {{ label }}
      <span v-if="optional" class="font-normal text-muted">(optional)</span>
    </label>
    <slot :id="id" :invalid="Boolean(error)" :describedby="error ? `${id}-error` : undefined" />
    <p v-if="error" :id="`${id}-error`" class="mt-1.5 text-sm text-rose-600">{{ error }}</p>
  </div>
</template>
