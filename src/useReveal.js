import { onMounted, onUnmounted, ref } from 'vue'

// Adds a `reveal` ref you bind to an element; flips `shown` true when it scrolls into view.
export function useReveal(threshold = 0.2) {
  const reveal = ref(null)
  const shown = ref(false)
  let observer

  onMounted(() => {
    if (!reveal.value) return
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          shown.value = true
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(reveal.value)
  })

  onUnmounted(() => observer?.disconnect())

  return { reveal, shown }
}
