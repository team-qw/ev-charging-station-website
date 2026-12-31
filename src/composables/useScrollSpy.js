import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Tracks page scroll and the last section whose top has passed the marker line. */
export function useScrollSpy(ids, offset = 160) {
  const active = ref(ids[0])
  const scrolled = ref(false)
  let frame = 0

  const update = () => {
    frame = 0
    scrolled.value = window.scrollY > 12
    let current = ids[0]
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= offset) current = id
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    active.value = atBottom ? ids[ids.length - 1] : current
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { active, scrolled }
}
