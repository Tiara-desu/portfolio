import { ref, onMounted, onUnmounted } from 'vue'

export function useActiveSection() {
  const activeSection = ref('hero')
  let observer = null

  onMounted(() => {
    const sections = document.querySelectorAll('[data-section]')
    if (sections.length === 0) return

    const observerOptions = {
      threshold: [0.2, 0.5, 0.8],
      rootMargin: '-80px 0px 0px 0px',
    }

    observer = new IntersectionObserver((entries) => {
      let maxRatio = 0
      let maxSection = activeSection.value

      entries.forEach((entry) => {
        if (entry.intersectionRatio > maxRatio) {
          maxRatio = entry.intersectionRatio
          maxSection = entry.target.dataset.section
        }
      })

      if (maxRatio > 0) {
        activeSection.value = maxSection
      }
    }, observerOptions)

    sections.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { activeSection }
}
