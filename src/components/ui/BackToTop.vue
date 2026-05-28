<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useSmoothScroll } from '../../composables/useSmoothScroll.js'

const { scrollTo } = useSmoothScroll()
const visible = ref(false)

let ticking = false
function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      visible.value = window.scrollY > window.innerHeight * 0.6
      ticking = false
    })
    ticking = true
  }
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function scrollTop() {
  scrollTo('#hero')
}
</script>

<template>
  <button
    v-show="visible"
    class="back-to-top"
    @click="scrollTop"
    aria-label="回到顶部"
  >
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 17V3M10 3L4 9M10 3L16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: var(--space-md);
  right: var(--space-md);
  z-index: 100;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s ease;
  animation: pulse-glow 3s infinite;
}

.back-to-top:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.4);
  color: var(--accent-cyan);
}
</style>
