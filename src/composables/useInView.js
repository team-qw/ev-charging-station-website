import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Becomes true the first time the target element enters the viewport. */
export function useInView(target, threshold = 0.3) {
  const inView = ref(false)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        inView.value = true
        observer.disconnect()
      },
      { threshold },
    )
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return inView
}
