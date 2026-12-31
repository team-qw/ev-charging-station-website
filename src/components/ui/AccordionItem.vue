<script setup>
import { useId } from 'vue'
import { Plus } from '@lucide/vue'

defineProps({
  title: { type: String, required: true },
  open: Boolean,
})
defineEmits(['toggle'])

const id = useId()
</script>

<template>
  <div
    class="rounded-2xl border transition-all duration-300"
    :class="open ? 'border-volt-200 bg-white shadow-soft' : 'border-line bg-white hover:border-slate-300'"
  >
    <h3>
      <button
        :id="`${id}-trigger`"
        type="button"
        class="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left text-base font-medium text-navy-900 sm:px-6 sm:text-[17px]"
        :aria-expanded="open"
        :aria-controls="`${id}-panel`"
        @click="$emit('toggle')"
      >
        {{ title }}
        <span
          class="grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ease-premium"
          :class="open ? 'rotate-45 bg-volt-400 text-navy-950' : 'bg-mist text-navy-900'"
        >
          <Plus class="size-4" aria-hidden="true" />
        </span>
      </button>
    </h3>
    <div
      :id="`${id}-panel`"
      role="region"
      :aria-labelledby="`${id}-trigger`"
      :inert="!open"
      class="grid transition-[grid-template-rows,opacity] duration-400 ease-premium"
      :class="open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <div class="px-5 pb-6 leading-relaxed text-muted sm:px-6 sm:pr-16"><slot /></div>
      </div>
    </div>
  </div>
</template>
